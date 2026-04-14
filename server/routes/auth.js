import { signup, login } from "../controllers/authController.js";
import express, { Router } from "express";

const authRoutes = express.Router()
authRoutes.post('/signup', signup)
authRoutes.post('/login', login)

export default authRoutes