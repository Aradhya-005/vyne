import authMiddleware from "../middlewares/authMiddleware.js";
import { getProfile, updateProfile, deleteUser, getAllUsers } from "../controllers/userController.js";
import express, { Router } from "express";

const userRouter  = express.Router()
//as this path require auth to be acessed 
// order of routes matter in express
userRouter.get("/users", getAllUsers);
userRouter.patch('/profile', authMiddleware, updateProfile)
userRouter.delete('/', authMiddleware, deleteUser)
userRouter.get('/:username', getProfile)


export default userRouter
