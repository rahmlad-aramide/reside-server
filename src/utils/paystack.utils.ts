import env from "../config/environment/index.ts";

const BASE = "https://api.paystack.co";

const headers = () => ({
  Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`,
  "Content-Type": "application/json",
});

async function call<T>(
  method: "GET" | "POST" | "PUT",
  path: string,
  body?: unknown,
): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: headers(),
    ...(body !== undefined && { body: JSON.stringify(body) }),
  });
  const json = (await res.json()) as { status: boolean; message: string; data: T };
  if (!json.status) throw Object.assign(new Error(json.message), { statusCode: 502 });
  return json.data;
}

// ── Transactions ──────────────────────────────────────────────────────────────
export interface InitiateTransactionResult {
  authorization_url: string;
  access_code: string;
  reference: string;
}

export const initiateTransaction = (params: {
  email: string;
  amount: number; // kobo
  reference: string;
  callback_url?: string;
  metadata?: Record<string, unknown>;
}) => call<InitiateTransactionResult>("POST", "/transaction/initialize", params);

export interface VerifyTransactionResult {
  status: string; // "success" | "failed" | "abandoned" | "pending"
  reference: string;
  amount: number; // kobo
  customer: { email: string };
  authorization?: { authorization_code: string; last4: string; bank: string };
}

export const verifyTransaction = (reference: string) =>
  call<VerifyTransactionResult>("GET", `/transaction/verify/${reference}`);

// ── Bank account resolution ───────────────────────────────────────────────────
export interface ResolveAccountResult {
  account_number: string;
  account_name: string;
  bank_id: number;
}

export const resolveAccount = (accountNumber: string, bankCode: string) =>
  call<ResolveAccountResult>(
    "GET",
    `/bank/resolve?account_number=${accountNumber}&bank_code=${bankCode}`,
  );

// ── Transfer recipients ───────────────────────────────────────────────────────
export interface CreateRecipientResult {
  recipient_code: string;
}

export const createTransferRecipient = (params: {
  type: "nuban";
  name: string;
  account_number: string;
  bank_code: string;
  currency: "NGN";
}) => call<CreateRecipientResult>("POST", "/transferrecipient", params);

// ── Transfers ─────────────────────────────────────────────────────────────────
export interface InitiateTransferResult {
  transfer_code: string;
  reference: string;
}

export const initiateTransfer = (params: {
  source: "balance";
  amount: number; // kobo
  recipient: string; // recipient_code
  reference: string;
  reason?: string;
}) => call<InitiateTransferResult>("POST", "/transfer", params);
