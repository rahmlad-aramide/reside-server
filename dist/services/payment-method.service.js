import { AppDataSource } from "../data-source.js";
import { PaymentMethod, PaymentMethodType } from "../entities/PaymentMethod.js";
const repo = () => AppDataSource.getRepository(PaymentMethod);
export const listPaymentMethodsService = (userId) => repo().find({ where: { userId }, order: { isDefault: "DESC", createdAt: "ASC" } });
export const addPaymentMethodService = async (userId, params) => {
    const isFirst = (await repo().count({ where: { userId } })) === 0;
    const method = repo().create({
        userId,
        type: PaymentMethodType.CARD,
        last4: params.last4,
        ...(params.bankName !== undefined && { bankName: params.bankName }),
        paystackToken: params.paystackToken,
        isDefault: isFirst,
    });
    return repo().save(method);
};
export const deletePaymentMethodService = async (id, userId) => {
    const method = await repo().findOne({ where: { id, userId } });
    if (!method)
        throw Object.assign(new Error("Payment method not found"), { statusCode: 404 });
    await repo().remove(method);
};
export const setDefaultPaymentMethodService = async (id, userId) => {
    const method = await repo().findOne({ where: { id, userId } });
    if (!method)
        throw Object.assign(new Error("Payment method not found"), { statusCode: 404 });
    await repo().update({ userId }, { isDefault: false });
    await repo().update(id, { isDefault: true });
    return repo().findOne({ where: { id } });
};
//# sourceMappingURL=payment-method.service.js.map