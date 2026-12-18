import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import User from "../models/User.js";

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET);
}

export const registerUser = async (req, res, next) => {
    try {
        const { name, email, password, role, managerEmail } = req.body;
        if (!name || !email || !password) {
            res.status(400);
            throw new Error("Vui lòng điền đầy đủ thông tin")
        }

        const userExist = await User.findOne({ email })
        if (userExist) {
            res.status(400);
            throw new Error("Email này đã được sử dụng");
        };

        let managerId = null;
        const finalRole = role === "Manager" ? "Manager" : "Member";
        
        if(finalRole === "Member" && managerEmail && managerEmail.trim()!==""){
            const manager = User.findOne({
                email: managerEmail,
                role: "Manager"
            });
            if(!manager){
                res.status(404);
                throw new Error("Không tìm thấy tài khoản quản lý với email này")
            }
            managerId = manager._id;
        }


        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            role: finalRole,
            managerId
        });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
            managerId: user.managerId,
        });
    } catch (error) {
        next(error);
    }
}

export const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            res.status(401);
            throw new Error("Nhập sai email hoặc mật khẩu");
        }

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            managerId: user.managerId,
            token: generateToken(user._id),
        })
    } catch (error) {
        next(error);
    }
}

export const getMembers = async(req, res, next) => {
    try{
        const members = await User.find({role: "Member", managerId: req.user._id,}).select("_id name email");

        res.json(members);
    } catch(error){
        next(error);
    }
}