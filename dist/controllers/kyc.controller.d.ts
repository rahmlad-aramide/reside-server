import type { Request, Response } from "express";
export declare const startKyc: (req: Request, res: Response) => Promise<void>;
export declare const getKycStatus: (req: Request, res: Response) => Promise<void>;
export declare const getKycById: (req: Request, res: Response) => Promise<void>;
export declare const updatePersonalInfo: (req: Request, res: Response) => Promise<void>;
export declare const updateBusinessInfo: (req: Request, res: Response) => Promise<void>;
export declare const updatePropertyDetails: (req: Request, res: Response) => Promise<void>;
export declare const addDocument: (req: Request, res: Response) => Promise<void>;
export declare const submitKyc: (req: Request, res: Response) => Promise<void>;
export declare const adminListPendingKyc: (req: Request, res: Response) => Promise<void>;
export declare const adminReviewKyc: (req: Request, res: Response) => Promise<void>;
//# sourceMappingURL=kyc.controller.d.ts.map