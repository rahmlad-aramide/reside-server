import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";
export declare class CommunityNotice extends BaseEntity {
    authorId: string;
    propertyId: string;
    title: string;
    content: string;
    publishedAt: Date;
    author: User;
    property: Property;
}
//# sourceMappingURL=CommunityNotice.d.ts.map