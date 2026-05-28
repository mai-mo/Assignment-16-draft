import { Document } from "mongoose";
import { Schema, model } from "mongoose"

export interface IUser extends Document {
    username: string,
    email: string,
    password: string,
    phone: string,
    isVerified: {
        type: Boolean,
        default: false;
    }
}

const userSchema = new Schema<IUser>(
    {
        username: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true
        },
        password: {
            type: String,
            required: true,
        },
        phone: {
            type: String
        }
    },
    {
        timestamps: true
    }
)

export const UserModel = model<IUser>("User", userSchema)
