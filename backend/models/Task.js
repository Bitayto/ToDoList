import mongoose from "mongoose";

const taskSchema = mongoose.Schema(
    {
        title:{type: String, required: true, trim: true},
        description:{type: String},
        completed:{type: Boolean, default: false},
        priority:{type: Number, default: 1, min: 1, max: 5}
    },
    {timestamps: true}
);

export default mongoose.model("Task", taskSchema);