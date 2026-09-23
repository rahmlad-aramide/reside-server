import jwt from "jsonwebtoken";
import env from "../config/environment/index.ts";

export interface JwtPayload {
  id: string;
  email: string;
  role: string;
}

export const signAccessToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, env.AUTH.JWT_SECRET, {
    expiresIn: env.AUTH.JWT_ACCESS_EXPIRES_IN as "15m",
  });
};

export const signRefreshToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, env.AUTH.JWT_REFRESH_SECRET, {
    expiresIn: env.AUTH.JWT_REFRESH_EXPIRES_IN as "7d",
  });
};

export const verifyAccessToken = (token: string): JwtPayload => {
  return jwt.verify(token, env.AUTH.JWT_SECRET) as JwtPayload;
};

export const verifyRefreshToken = (token: string): JwtPayload => {
  return jwt.verify(token, env.AUTH.JWT_REFRESH_SECRET) as JwtPayload;
};
