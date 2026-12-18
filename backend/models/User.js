import mongoose from "mongoose";

const UserSchema = mongoose.Schema(
    {
        name: {type: String, required: true, unique: true},
        email: {type: String, required: true, unique: true},
        password: {type: String, required: true},
        role: {type: String, enum: ["Member", "Manager"], default: "Member"},
        managerId: {type: mongoose.Schema.Types.ObjectId, ref: "User", default: null},
    },
    {timestamps: true},
)

export default mongoose.model("User", UserSchema);