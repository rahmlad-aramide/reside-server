import { AppDataSource } from "../data-source.js";
import { Payment, PaymentStatus, PaymentType } from "../entities/Payment.js";
import { Lease } from "../entities/Lease.js";
import { User } from "../entities/User.js";
import { UserRole } from "../entities/User.js";
import { initiateTransaction, verifyTransaction } from "../utils/paystack.utils.js";
import { v4 as uuidv4 } from "uuid";
const payRepo = () => AppDataSource.getRepository(Payment);
const leaseRepo = () => AppDataSource.getRepository(Lease);
export const initiatePaymentService = async (tenantId, params) => {
    // Idempotency check
    const existing = await payRepo().findOne({
        where: { tenantId, idempotencyKey: params.idempotencyKey },
    });
    if (existing) {
        if (existing.status === PaymentStatus.SUCCESS) {
            throw Object.assign(new Error("Payment already completed"), { statusCode: 409 });
        }
        if (existing.paystackReference) {
            return { paymentId: existing.id, paystackReference: existing.paystackReference };
        }
    }
    // Validate lease ownership if provided
    if (params.leaseId) {
        const lease = await leaseRepo().findOne({ where: { id: params.leaseId } });
        if (!lease)
            throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
        if (lease.tenantId !== tenantId)
            throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    }
    const user = await AppDataSource.getRepository(User).findOne({ where: { id: tenantId } });
    if (!user)
        throw Object.assign(new Error("User not found"), { statusCode: 404 });
    const reference = `reside_${uuidv4().replace(/-/g, "").slice(0, 20)}`;
    const payment = payRepo().create({
        tenantId,
        leaseId: params.leaseId ?? null,
        type: params.type,
        amount: params.amount,
        status: PaymentStatus.PENDING,
        paystackReference: reference,
        idempotencyKey: params.idempotencyKey,
    });
    await payRepo().save(payment);
    const result = await initiateTransaction({
        email: user.email,
        amount: params.amount,
        reference,
        ...(params.callbackUrl !== undefined && { callback_url: params.callbackUrl }),
        metadata: {
            paymentId: payment.id,
            type: params.type,
            ...(params.leaseId !== undefined && { leaseId: params.leaseId }),
        },
    });
    return {
        paymentId: payment.id,
        paystackReference: reference,
        authorizationUrl: result.authorization_url,
        accessCode: result.access_code,
    };
};
export const verifyPaymentService = async (tenantId, reference) => {
    const payment = await payRepo().findOne({ where: { paystackReference: reference } });
    if (!payment)
        throw Object.assign(new Error("Payment not found"), { statusCode: 404 });
    if (payment.tenantId !== tenantId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    if (payment.status === PaymentStatus.SUCCESS)
        return payment;
    const result = await verifyTransaction(reference);
    if (result.status === "success") {
        await markPaymentSuccess(reference);
        return payRepo().findOne({ where: { id: payment.id } });
    }
    if (result.status === "failed") {
        await payRepo().update(payment.id, { status: PaymentStatus.FAILED });
    }
    return payRepo().findOne({ where: { id: payment.id } });
};
// Called by both the verify endpoint and the Paystack webhook
export const markPaymentSuccess = async (reference) => {
    const payment = await payRepo().findOne({ where: { paystackReference: reference } });
    if (!payment || payment.status === PaymentStatus.SUCCESS)
        return;
    await payRepo().update(payment.id, {
        status: PaymentStatus.SUCCESS,
        paidAt: new Date(),
    });
};
export const listPaymentsService = async (userId, role, page, limit) => {
    const repo = payRepo();
    const qb = repo
        .createQueryBuilder("p")
        .orderBy("p.createdAt", "DESC")
        .skip((page - 1) * limit)
        .take(limit);
    if (role === UserRole.LANDLORD) {
        qb.innerJoin(Lease, "l", "l.id = p.leaseId AND l.landlordId = :userId", { userId });
    }
    else if (role === UserRole.ADMIN) {
        // all
    }
    else {
        qb.where("p.tenantId = :userId", { userId });
    }
    const [data, total] = await qb.getManyAndCount();
    return { data, total };
};
export const getPaymentService = async (id, userId, role) => {
    const payment = await payRepo().findOne({ where: { id } });
    if (!payment)
        throw Object.assign(new Error("Payment not found"), { statusCode: 404 });
    if (role === UserRole.ADMIN)
        return payment;
    if (payment.tenantId === userId)
        return payment;
    if (role === UserRole.LANDLORD && payment.leaseId) {
        const lease = await leaseRepo().findOne({ where: { id: payment.leaseId } });
        if (lease?.landlordId === userId)
            return payment;
    }
    throw Object.assign(new Error("Access denied"), { statusCode: 403 });
};
//# sourceMappingURL=payment.service.js.map