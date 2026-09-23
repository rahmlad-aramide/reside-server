import { BaseEntity } from "./BaseEntity.ts";
import { Application } from "./Application.ts";
export declare enum ApplicationDocumentType {
    GOV_ID = "gov_id",
    INCOME_PROOF = "income_proof",
    HEADSHOT = "headshot",
    EMPLOYER_INFO = "employer_info",
    CONSENT = "consent"
}
export declare class ApplicationDocument extends BaseEntity {
    applicationId: string;
    type: ApplicationDocumentType;
    url: string;
    key: string;
    application: Application;
}
//# sourceMappingURL=ApplicationDocument.d.ts.map