import { BaseEntity } from "./BaseEntity.ts";
import { Escrow } from "./Escrow.ts";
export declare class EscrowCondition extends BaseEntity {
    escrowId: string;
    description: string;
    isMet: boolean;
    metAt: Date;
    escrow: Escrow;
}
//# sourceMappingURL=EscrowCondition.d.ts.map