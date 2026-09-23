import { type Response } from "express";

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
}

export const handleResponse = (
  res: Response,
  status: number,
  message: string,
  data: unknown = null,
  meta?: PaginationMeta,
) => {
  res.status(status).json({ status, message, data, ...(meta ? { meta } : {}) });
};
