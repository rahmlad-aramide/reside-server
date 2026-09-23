import { type Request, type Response, type NextFunction } from "express";
export declare const createApplication: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const listApplications: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const listAssignedApplications: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getApplication: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateApplication: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const withdrawApplication: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const patchApplicationStatus: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const sendWelcomePack: (_req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const addDocument: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const listDocuments: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteDocument: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getLeaseForApplication: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const signLease: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getPropertyApplicationsController: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=application.controller.d.ts.map