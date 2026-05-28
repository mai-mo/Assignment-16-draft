import { Schema, model } from "mongoose";
const userSchema = new Schema({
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
}, {
    timestamps: true
});
export const UserModel = model("User", userSchema);
//# sourceMappingURL=user.model.js.map