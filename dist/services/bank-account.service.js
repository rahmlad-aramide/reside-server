import { AppDataSource } from "../data-source.js";
import { BankAccount } from "../entities/BankAccount.js";
import { resolveAccount, createTransferRecipient } from "../utils/paystack.utils.js";
const repo = () => AppDataSource.getRepository(BankAccount);
export const listBankAccountsService = (userId) => repo().find({ where: { userId }, order: { isDefault: "DESC", createdAt: "ASC" } });
export const addBankAccountService = async (userId, params) => {
    const existing = await repo().findOne({
        where: { userId, accountNumber: params.accountNumber, bankCode: params.bankCode },
    });
    if (existing)
        throw Object.assign(new Error("Bank account already linked"), { statusCode: 409 });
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
    });
    return repo().save(account);
};
export const deleteBankAccountService = async (id, userId) => {
    const account = await repo().findOne({ where: { id, userId } });
    if (!account)
        throw Object.assign(new Error("Bank account not found"), { statusCode: 404 });
    await repo().remove(account);
};
export const setDefaultBankAccountService = async (id, userId) => {
    const account = await repo().findOne({ where: { id, userId } });
    if (!account)
        throw Object.assign(new Error("Bank account not found"), { statusCode: 404 });
    await repo().update({ userId }, { isDefault: false });
    await repo().update(id, { isDefault: true });
    return repo().findOne({ where: { id } });
};
//# sourceMappingURL=bank-account.service.js.map