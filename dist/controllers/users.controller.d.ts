import { type Request, type Response, type NextFunction } from "express";
export declare const getMe: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateMe: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteMe: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getEmployment: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateEmployment: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getPublicProfile: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const listUsers: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const banUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const unbanUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const verifyUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const adminUpdateUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const adminDeleteUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=users.controller.d.ts.map