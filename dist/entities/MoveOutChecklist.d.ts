import { BaseEntity } from "./BaseEntity.ts";
import { MoveOutRecord, MoveOutChecklistItem } from "./MoveOutRecord.ts";
export declare class MoveOutChecklist extends BaseEntity {
    moveOutRecordId: string;
    item: MoveOutChecklistItem;
    isCompleted: boolean;
    completedAt: Date;
    moveOutRecord: MoveOutRecord;
}
//# sourceMappingURL=MoveOutChecklist.d.ts.map