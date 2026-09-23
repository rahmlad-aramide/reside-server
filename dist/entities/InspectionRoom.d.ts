import { BaseEntity } from "./BaseEntity.ts";
export declare enum InspectionType {
    MOVE_IN = "move_in",
    MOVE_OUT = "move_out"
}
export declare class InspectionRoom extends BaseEntity {
    inspectionId: string;
    inspectionType: InspectionType;
    name: string;
    notes: string;
    isComplete: boolean;
}
//# sourceMappingURL=InspectionRoom.d.ts.map