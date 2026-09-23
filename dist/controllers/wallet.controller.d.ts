import { type Request, type Response, type NextFunction } from "express";
export declare const getWallet: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deposit: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const verifyDeposit: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const withdraw: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const listWalletTransactions: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getWalletSettings: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateWalletSettings: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=wallet.controller.d.ts.map