import { type Request, type Response, type NextFunction } from "express";
export declare const listConversations: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const startConversation: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getConversation: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const sendMessage: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const markConversationRead: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=conversation.controller.d.ts.map