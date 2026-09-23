import { AppDataSource } from "../data-source.ts";
import { BankAccount } from "../entities/BankAccount.ts";
import { resolveAccount, createTransferRecipient } from "../utils/paystack.utils.ts";

const repo = () => AppDataSource.getRepository(BankAccount);

export const listBankAccountsService = (userId: string) =>
  repo().find({ where: { userId }, order: { isDefault: "DESC", createdAt: "ASC" } });

export const addBankAccountService = async (
  userId: string,
  params: { accountNumber: string; bankCode: string },
) => {
  const existing = await repo().findOne({
    where: { userId, accountNumber: params.accountNumber, bankCode: params.bankCode },
  });
  if (existing) throw Object.assign(new Error("Bank account already linked"), { statusCode: 409 });

  const resolved = await resolveAccount(params.accountNumber, params.bankCode);

  const recipient = await createTransferRecipient({
    type: "nuban",
    name: resolved.account_name,
    account_number: params.accountNumber,
    bank_code: params.bankCode,
    currency: "NGN",
  });

  const isFirst = (await repo().count({ where: { userId } })) === 0;

  const account = repo().create({
    userId,
    accountNumber: params.accountNumber,
    bankCode: params.bankCode,
    bankName: String(resolved.bank_id),
    accountName: resolved.account_name,
    paystackRecipientCode: recipient.recipient_code,
    isVerified: true,
    isDefault: isFirst,
  } as never);

  return repo().save(account);
};

export const deleteBankAccountService = async (id: string, userId: string) => {
  const account = await repo().findOne({ where: { id, userId } });
  if (!account) throw Object.assign(new Error("Bank account not found"), { statusCode: 404 });
  await repo().remove(account);
};

export const setDefaultBankAccountService = async (id: string, userId: string) => {
  const account = await repo().findOne({ where: { id, userId } });
  if (!account) throw Object.assign(new Error("Bank account not found"), { statusCode: 404 });

  await repo().update({ userId }, { isDefault: false } as never);
  await repo().update(id, { isDefault: true } as never);

  return repo().findOne({ where: { id } });
};
