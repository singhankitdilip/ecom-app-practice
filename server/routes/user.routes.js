import express from "express";
import { verifyAdmin, verifyToken } from "../middleware/auth.middleware";
import { deleteUser, getUser } from "../controller/user.controller";

const router = express.Router();

router.get("/",verifyToken, getUser)
router.delete("/:id",verifyToken,verifyAdmin, deleteUser)

export default router;