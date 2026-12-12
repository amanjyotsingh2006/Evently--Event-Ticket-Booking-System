import express from "express"
import { login, logout, register } from "../controller/auth.controller.js";
import { getAllUsers } from "../controller/user.controller.js";
import isAdmin from "../middleware/admin.middleware.js";
import protectRoute from "../middleware/auth.middleware.js";

const router = express.Router()

router.post("/register", register)
router.post("/login", login)
router.post("/logout", logout);

router.get("/admin/users", protectRoute, isAdmin, getAllUsers);

export default router;