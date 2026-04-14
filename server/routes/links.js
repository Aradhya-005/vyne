import { deleteUser, getProfile, saveLinks } from "../controllers/linksController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import express, { Router } from "express";

const linkRouter  = express.Router()
//as this path require auth to be acessed 
linkRouter.put('/links', authMiddleware, saveLinks)
linkRouter.delete('/user', authMiddleware, deleteUser)
linkRouter.get('/:username', getProfile)

export default linkRouter

