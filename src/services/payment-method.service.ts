import { AppDataSource } from "../data-source.ts";
import { PaymentMethod, PaymentMethodType } from "../entities/PaymentMethod.ts";

const repo = () => AppDataSource.getRepository(PaymentMethod);

export const listPaymentMethodsService = (userId: string) =>
  repo().find({ where: { userId }, order: { isDefault: "DESC", createdAt: "ASC" } });

export const addPaymentMethodService = async (
  userId: string,
  params: { paystackToken: string; last4: string; bankName?: string | undefined },
) => {
  const isFirst = (await repo().count({ where: { userId } })) === 0;

  const method = repo().create({
    userId,
    type: PaymentMethodType.CARD,
    last4: params.last4,
    ...(params.bankName !== undefined && { bankName: params.bankName }),
    paystackToken: params.paystackToken,
    isDefault: isFirst,
  } as never);

  return repo().save(method);
};

export const deletePaymentMethodService = async (id: string, userId: string) => {
  const method = await repo().findOne({ where: { id, userId } });
  if (!method) throw Object.assign(new Error("Payment method not found"), { statusCode: 404 });
  await repo().remove(method);
};

export const setDefaultPaymentMethodService = async (id: string, userId: string) => {
  const method = await repo().findOne({ where: { id, userId } });
  if (!method) throw Object.assign(new Error("Payment method not found"), { statusCode: 404 });

  await repo().update({ userId }, { isDefault: false } as never);
  await repo().update(id, { isDefault: true } as never);

  return repo().findOne({ where: { id } });
};
