import Task from "../models/Task.js";

export const getTasks = async(req, res, next) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error) {
        next(error);
    }
}

export const createTask = async(req, res, next) => {
    try{
        const {title, description, completed, priority} = req.body;
        const task = await new Task({title, description, completed, priority});
        const createdTask = await task.save();
        res.status(201).json(createdTask);
    } catch (error) {
        next(error);
    }
}

export const updateTask = async(req, res, next) => {
    try{
        const id = req.params.id;
        const {title, description, completed, priority} = req.body;
        const task = await Task.findByIdAndUpdate(id, {title, description, completed, priority}, {new: true});
        if(!task){
            res.status(404);
            throw new Error("Không tìm thấy công việc");
        }
        res.json(task);
    } catch (error) {
        next(error);
    }
}

export const deleteTask = async(req, res, next) => {
    try {
        const id = req.params.id;
        const task = await Task.findByIdAndDelete(id);
        if(!task){
            res.status(404);
            throw new Error("Không tìm thấy công việc");
        }
        res.json({message: "Công việc đã được xóa"});
    } catch (error) {
        next(error);
    }
}
