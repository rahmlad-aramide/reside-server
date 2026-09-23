import { type Request, type Response, type NextFunction } from "express";
export declare const getMoveIn: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const createMoveIn: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getMoveInRooms: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const createMoveInRoom: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateMoveInRoom: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const addMoveInRoomPhoto: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteMoveInRoomPhoto: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getMoveOut: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const createMoveOut: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const patchChecklistItem: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getMoveOutRooms: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateMoveOutRoom: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const addMoveOutRoomPhoto: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const scheduleInspection: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getRefundEstimate: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const addMoveOutNote: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=inspection.controller.d.ts.map