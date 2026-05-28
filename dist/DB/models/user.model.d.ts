import { Document } from "mongoose";
export interface IUser extends Document {
    username: string;
    email: string;
    password: string;
    phone: string;
    isVerified: {
        type: Boolean;
        default: false;
    };
}
export declare const UserModel: import("mongoose").Model<IUser, {}, {}, {}, Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUser>;
//# sourceMappingURL=user.model.d.ts.map