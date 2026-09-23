var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.js";
import { Application } from "./Application.js";
export var ApplicationDocumentType;
(function (ApplicationDocumentType) {
    ApplicationDocumentType["GOV_ID"] = "gov_id";
    ApplicationDocumentType["INCOME_PROOF"] = "income_proof";
    ApplicationDocumentType["HEADSHOT"] = "headshot";
    ApplicationDocumentType["EMPLOYER_INFO"] = "employer_info";
    ApplicationDocumentType["CONSENT"] = "consent";
})(ApplicationDocumentType || (ApplicationDocumentType = {}));
let ApplicationDocument = class ApplicationDocument extends BaseEntity {
    applicationId;
    type;
    url;
    key;
    application;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], ApplicationDocument.prototype, "applicationId", void 0);
__decorate([
    Column({ type: "enum", enum: ApplicationDocumentType }),
    __metadata("design:type", String)
], ApplicationDocument.prototype, "type", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], ApplicationDocument.prototype, "url", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], ApplicationDocument.prototype, "key", void 0);
__decorate([
    ManyToOne(() => Application, { onDelete: "CASCADE" }),
    JoinColumn({ name: "applicationId" }),
    __metadata("design:type", Application)
], ApplicationDocument.prototype, "application", void 0);
ApplicationDocument = __decorate([
    Entity("application_documents")
], ApplicationDocument);
export { ApplicationDocument };
//# sourceMappingURL=ApplicationDocument.js.map