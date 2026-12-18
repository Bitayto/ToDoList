import express from "express"
import{
    registerUser,
    loginUser,
    getMembers,
} from '../controllers/authController.js'
import { protect, isManager} from '../middlewares/authMiddleware.js'

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/members", protect, isManager, getMembers)

export default router