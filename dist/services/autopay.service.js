import { AppDataSource } from "../data-source.js";
import { Autopay, AutopayFrequency } from "../entities/Autopay.js";
import { Lease } from "../entities/Lease.js";
import { PaymentMethod } from "../entities/PaymentMethod.js";
const repo = () => AppDataSource.getRepository(Autopay);
export const getAutopayService = async (tenantId) => {
    return repo().findOne({
        where: { tenantId, isActive: true },
        relations: { lease: true, paymentMethod: true },
    });
};
export const createAutopayService = async (tenantId, params) => {
    const existing = await repo().findOne({ where: { tenantId, leaseId: params.leaseId, isActive: true } });
    if (existing)
        throw Object.assign(new Error("Autopay already set up for this lease"), { statusCode: 409 });
    const lease = await AppDataSource.getRepository(Lease).findOne({ where: { id: params.leaseId, tenantId } });
    if (!lease)
        throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
    const method = await AppDataSource.getRepository(PaymentMethod).findOne({ where: { id: params.paymentMethodId, userId: tenantId } });
    if (!method)
        throw Object.assign(new Error("Payment method not found"), { statusCode: 404 });
    const autopay = repo().create({
        tenantId,
        leaseId: params.leaseId,
        frequency: params.frequency,
        preferredDay: params.preferredDay,
        paymentMethodId: params.paymentMethodId,
        smsReminders: params.smsReminders ?? true,
        isActive: true,
    });
    return repo().save(autopay);
};
export const updateAutopayService = async (tenantId, params) => {
    const autopay = await repo().findOne({ where: { tenantId, isActive: true } });
    if (!autopay)
        throw Object.assign(new Error("No active autopay found"), { statusCode: 404 });
    if (params.paymentMethodId !== undefined) {
        const method = await AppDataSource.getRepository(PaymentMethod).findOne({
            where: { id: params.paymentMethodId, userId: tenantId },
        });
        if (!method)
            throw Object.assign(new Error("Payment method not found"), { statusCode: 404 });
    }
    await repo().update(autopay.id, params);
    return repo().findOne({
        where: { id: autopay.id },
        relations: { lease: true, paymentMethod: true },
    });
};
export const cancelAutopayService = async (tenantId) => {
    const autopay = await repo().findOne({ where: { tenantId, isActive: true } });
    if (!autopay)
        throw Object.assign(new Error("No active autopay found"), { statusCode: 404 });
    await repo().update(autopay.id, { isActive: false });
};
//# sourceMappingURL=autopay.service.js.map