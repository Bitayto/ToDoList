import Task from "../models/Task.js";
import User from "../models/User.js";

export const getTasks = async (req, res, next) => {
    try {
        let filter = {};

        if (req.user.role === "Manager") {
            filter = { fromUser: req.user._id }
        } else {
            filter = { toUser: req.user._id }
        }
        const tasks = await Task.find(filter)
            .populate("toUser", "name email")
            .populate("fromUser", "name email role")
            .sort({ createdAt: -1 });
        res.json(tasks);
    } catch (error) {
        next(error);
    }
}

export const createTask = async (req, res, next) => {
    try {
        const { title, description, completed, priority, toUser } = req.body;
        if (!title) {
            res.status(400);
            throw new Error("Vui lòng nhập tiêu đề công việc")
        }

        if (!toUser) {
            res.status(400);
            throw new Error("Vui lòng chọn người nhận việc")
        }

        if (toUser.toString() !== req.user._id.toString()) {
            if (req.user.role !== "Manager") {
                res.status(403);
                throw new Error("Bạn không có quyền giao việc cho người khác")
            }

            const assignedTo = await User.findById(toUser);
            if (!assignedTo || assignedTo.managerId?.toString() !== req.user._id.toString()) {
                res.status(403);
                throw new Error("Bạn chỉ được giao việc cho thành viên trong nhóm")
            }
        }

        const task = new Task({ title, description, completed, priority, fromUser: req.user._id, toUser });
        const createdTask = await task.save();
        res.status(201).json(createdTask);
    } catch (error) {
        next(error);
    }
}

export const updateTask = async (req, res, next) => {
    try {
        const id = req.params.id;
        const { title, description, completed, priority } = req.body;
        const task = await Task.findById(id);

        if (!task) {
            res.status(404);
            throw new Error("Không tìm thấy công việc");
        }

        if(!(task.fromUser.toString() === task.toUser.toString() && task.fromUser.toString() === req.user._id.toString())){
            if (req.user._id.toString() !== task.fromUser.toString()) {
                res.status(403);
                throw new Error("Bạn không có quyền sửa công việc này")
            }

            if (req.user.role === "Manager") {
                const targetUser = await User.findById(task.toUser);
                if (1) {
                    if (!targetUser || req.user._id.toString() !== targetUser.managerId?.toString()) {
                        res.status(403);
                        throw new Error("Bạn không có quyền sửa việc cho người này")
                    }
                }
            }
        }

        const updatedTask = await Task.findByIdAndUpdate(id, { title, description, completed, priority }, { new: true })

        res.json(updatedTask);
    } catch (error) {
        next(error);
    }
}

export const deleteTask = async (req, res, next) => {
    try {
        const id = req.params.id;
        const task = await Task.findById(id);
        if (!task) {
            res.status(404);
            throw new Error("Không tìm thấy công việc");
        }

        if (req.user._id.toString() !== task.fromUser.toString()) {
            res.status(403);
            throw new Error("Bạn không có quyền xóa công việc này")
        }

        await Task.findByIdAndDelete(id)
        res.json({ message: "Công việc đã được xóa" });
    } catch (error) {
        next(error);
    }
}

