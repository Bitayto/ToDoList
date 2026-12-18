import dotenv from "dotenv"
import bcrypt from "bcryptjs";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Task from "./models/Task.js";

dotenv.config();
await connectDB();
const seedData = async () => {
    try {
        await Task.deleteMany();
        await User.deleteMany();

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("123456", salt);

        const manager = await User.create({
            name: "Nguyễn Quản Lý",
            email: "manager@gmail.com",
            password: hashedPassword,
            role: "Manager",
        });

        
        const [member1, member2] = await User.insertMany([
            {
                name: "Trần Thành Viên 1",
                email: "member1@gmail.com",
                password: hashedPassword,
                role: "Member",
                managerId: manager._id,
            },
            {
                name: "Lê Thành Viên 2",
                email: "member2@gmail.com",
                password: hashedPassword,
                role: "Member",
                managerId: manager._id,
            },
        ]);

        await Task.insertMany([
            {
                title: "Thiết kế giao diện trang Login",
                description: "Làm form đăng nhập và đăng ký bằng Tailwind",
                completed: false,
                deleteRequested: false,
                toUser: member1._id,
                fromUser: manager._id,
            },
            {
                title: "Viết API phân quyền JWT",
                description: "Hoàn thành middleware protect và isManager",
                completed: true,
                deleteRequested: true,
                toUser: member1._id,
                fromUser: manager._id,
            },
            {
                title: "Kiểm thử luồng duyệt xóa",
                description: "Test trên Postman với 2 role khác nhau",
                completed: false,
                deleteRequested: false,
                toUser: member2._id,
                fromUser: manager._id,
            },
        ]);
        console.log("Nạp dữ liệu thành công. Mật khẩu là 123456")
        process.exit();
    } catch(error){
        console.error("Lỗi khi seed dữ liệu", error);
        process.exit(1);
    }
}

seedData();