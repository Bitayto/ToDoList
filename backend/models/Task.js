import mongoose from "mongoose";

const taskSchema = mongoose.Schema(
    {
        title:{type: String, required: true, trim: true},
        description:{type: String},
        completed:{type: Boolean, default: false},
        priority:{type: Number, default: 1, min: 1, max: 5},
        deleteRequest: {type: Boolean, default: false},
        fromUser: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
        toUser: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    },
    {timestamps: true}
);

export default mongoose.model("Task", taskSchema);