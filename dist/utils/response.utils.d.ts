import { type Response } from "express";
export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
}
export declare const handleResponse: (res: Response, status: number, message: string, data?: unknown, meta?: PaginationMeta) => void;
//# sourceMappingURL=response.utils.d.ts.map