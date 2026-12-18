import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async(req, res, next) => {

    try {
        const authHeader = req.headers.authorization;
        const match = authHeader && authHeader.match(/^Bearer\s+(.+)$/i);
        if (!match){
            res.status(401);
            throw new Error('Thiếu access token');
        }
        const token = authHeader.split(' ')[1];

        let payload = jwt.verify(token, process.env.JWT_SECRET);

        req.user = await User.findById(payload.id).select("-password")

        if(!req.user){
            res.status(401);
            throw new Error("Người dùng không tồn tại");
        }

        next()
    } catch(error) {
        res.status(401);
        next(new Error("Token không hợp lệ hoặc đã hết hạn"))
    }
}

export const isManager = (req, res, next) => {
    if(req.user && req.user.role === "Manager"){
        next();
    } else{
        res.status(403);
        next(new Error("Chỉ quản lý mới thực hiện được thao tác này"));
    }
}