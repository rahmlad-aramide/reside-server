import env from "../config/environment/index.js";
const BASE = "https://api.paystack.co";
const headers = () => ({
    Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`,
    "Content-Type": "application/json",
});
async function call(method, path, body) {
    const res = await fetch(`${BASE}${path}`, {
        method,
        headers: headers(),
        ...(body !== undefined && { body: JSON.stringify(body) }),
    });
    const json = (await res.json());
    if (!json.status)
        throw Object.assign(new Error(json.message), { statusCode: 502 });
    return json.data;
}
export const initiateTransaction = (params) => call("POST", "/transaction/initialize", params);
export const verifyTransaction = (reference) => call("GET", `/transaction/verify/${reference}`);
export const resolveAccount = (accountNumber, bankCode) => call("GET", `/bank/resolve?account_number=${accountNumber}&bank_code=${bankCode}`);
export const createTransferRecipient = (params) => call("POST", "/transferrecipient", params);
export const initiateTransfer = (params) => call("POST", "/transfer", params);
//# sourceMappingURL=paystack.utils.js.map