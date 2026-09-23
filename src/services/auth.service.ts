import crypto from "crypto";
import { AppDataSource } from "../data-source.ts";
import { User, UserRole } from "../entities/User.ts";
import { RefreshToken } from "../entities/RefreshToken.ts";
import { hashPassword, comparePassword } from "../utils/password.utils.ts";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt.utils.ts";

const userRepo = () => AppDataSource.getRepository(User);
const refreshTokenRepo = () => AppDataSource.getRepository(RefreshToken);

interface RegisterInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
  role?: UserRole;
}

interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

const buildTokenPair = async (user: User): Promise<TokenPair> => {
  const payload = { id: user.id, email: user.email, role: user.role };
  const accessToken = signAccessToken(payload);
  const rawRefresh = signRefreshToken(payload);

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  const record = refreshTokenRepo().create({
    userId: user.id,
    token: rawRefresh,
    expiresAt,
  });
  await refreshTokenRepo().save(record);

  return { accessToken, refreshToken: rawRefresh };
};

export const registerService = async (input: RegisterInput) => {
  const existing = await userRepo().findOne({
    where: { email: input.email },
    withDeleted: true,
  });
  if (existing) throw Object.assign(new Error("Email already in use"), { statusCode: 409 });

  const passwordHash = await hashPassword(input.password);
  const emailVerificationToken = crypto.randomBytes(32).toString("hex");

  const user = userRepo().create({
    ...input,
    passwordHash,
    role: input.role ?? UserRole.TENANT,
    emailVerificationToken,
  });
  await userRepo().save(user);

  const tokens = await buildTokenPair(user);
  return { user: sanitizeUser(user), ...tokens };
};

export const loginService = async (email: string, password: string) => {
  const user = await userRepo()
    .createQueryBuilder("user")
    .addSelect("user.passwordHash")
    .where("user.email = :email", { email })
    .getOne();

  if (!user) throw Object.assign(new Error("Invalid credentials"), { statusCode: 401 });
  if (user.isBanned) throw Object.assign(new Error("Account is banned"), { statusCode: 403 });

  const valid = await comparePassword(password, user.passwordHash);
  if (!valid) throw Object.assign(new Error("Invalid credentials"), { statusCode: 401 });

  const tokens = await buildTokenPair(user);
  return { user: sanitizeUser(user), ...tokens };
};

export const refreshService = async (token: string) => {
  let payload: ReturnType<typeof verifyRefreshToken>;
  try {
    payload = verifyRefreshToken(token);
  } catch {
    throw Object.assign(new Error("Invalid or expired refresh token"), { statusCode: 401 });
  }

  const record = await refreshTokenRepo().findOne({ where: { token } });
  if (!record || record.revokedAt) {
    throw Object.assign(new Error("Refresh token revoked or not found"), { statusCode: 401 });
  }
  if (new Date() > record.expiresAt) {
    throw Object.assign(new Error("Refresh token expired"), { statusCode: 401 });
  }

  await refreshTokenRepo().update(record.id, { revokedAt: new Date() });

  const user = await userRepo().findOne({ where: { id: payload.id } });
  if (!user) throw Object.assign(new Error("User not found"), { statusCode: 404 });

  return buildTokenPair(user);
};

export const logoutService = async (token: string) => {
  await refreshTokenRepo().update({ token }, { revokedAt: new Date() });
};

export const verifyEmailService = async (token: string) => {
  const user = await userRepo()
    .createQueryBuilder("user")
    .addSelect("user.emailVerificationToken")
    .where("user.emailVerificationToken = :token", { token })
    .getOne();

  if (!user) throw Object.assign(new Error("Invalid verification token"), { statusCode: 400 });

  await userRepo().update(user.id, {
    isEmailVerified: true,
    emailVerificationToken: undefined as unknown as string,
  });
};

export const forgotPasswordService = async (email: string) => {
  const user = await userRepo().findOne({ where: { email } });
  if (!user) return;

  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

  await userRepo().update(user.id, {
    passwordResetToken: token,
    passwordResetExpiresAt: expiresAt,
  });

  // TODO: send email with reset link using email.utils.ts
  return token;
};

export const resetPasswordService = async (
  token: string,
  newPassword: string,
) => {
  const user = await userRepo()
    .createQueryBuilder("user")
    .addSelect(["user.passwordResetToken", "user.passwordResetExpiresAt"])
    .where("user.passwordResetToken = :token", { token })
    .getOne();

  if (!user) throw Object.assign(new Error("Invalid reset token"), { statusCode: 400 });
  if (new Date() > user.passwordResetExpiresAt) {
    throw Object.assign(new Error("Reset token expired"), { statusCode: 400 });
  }

  const passwordHash = await hashPassword(newPassword);
  await userRepo().update(user.id, {
    passwordHash,
    passwordResetToken: undefined as unknown as string,
    passwordResetExpiresAt: undefined as unknown as Date,
  });

  await refreshTokenRepo().update({ userId: user.id }, { revokedAt: new Date() });
};

export const changePasswordService = async (
  userId: string,
  currentPassword: string,
  newPassword: string,
) => {
  const user = await userRepo()
    .createQueryBuilder("user")
    .addSelect("user.passwordHash")
    .where("user.id = :id", { id: userId })
    .getOne();

  if (!user) throw Object.assign(new Error("User not found"), { statusCode: 404 });

  const valid = await comparePassword(currentPassword, user.passwordHash);
  if (!valid) throw Object.assign(new Error("Current password is incorrect"), { statusCode: 400 });

  const passwordHash = await hashPassword(newPassword);
  await userRepo().update(userId, { passwordHash });
};

const sanitizeUser = (user: User) => ({
  id: user.id,
  email: user.email,
  phone: user.phone,
  firstName: user.firstName,
  lastName: user.lastName,
  role: user.role,
  isEmailVerified: user.isEmailVerified,
  isPhoneVerified: user.isPhoneVerified,
  isVerifiedByAdmin: user.isVerifiedByAdmin,
  isBanned: user.isBanned,
  avatarUrl: user.avatarUrl,
  bio: user.bio,
  oauthProvider: user.oauthProvider,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});
