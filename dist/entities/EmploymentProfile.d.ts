import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
export declare enum IncomeRange {
    BELOW_100K = "below_100k",
    FROM_100K_TO_500K = "100k_500k",
    FROM_500K_TO_1M = "500k_1m",
    FROM_1M_TO_5M = "1m_5m",
    ABOVE_5M = "above_5m"
}
export declare class EmploymentProfile extends BaseEntity {
    userId: string;
    employerName: string;
    jobTitle: string;
    incomeRange: IncomeRange;
    workAddress: string;
    user: User;
}
//# sourceMappingURL=EmploymentProfile.d.ts.map