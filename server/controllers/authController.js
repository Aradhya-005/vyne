import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../prisma/client.js";

export const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;


     // check if user exist
    const existingUser = await prisma.user.findUnique({
        where:{email}
    })
    if(existingUser){
      return res.status(400).json({
        message: "User already exists",
      });
    }
    const salt = 10;
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
      },
    });
   

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.json({
      token,
      user: { id: user.id, username: user.username, email: user.email },
    });
  } catch (error) {
    console.log(error)
    res.status(500).json({
        message:"server error"
    })
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    // step 1 - find user by email only
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    // step 2 - check password
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(401).json({ message: "invalid credentials " })
    }

    // step 3 - return token
    const token = jwt.sign({id:user.id}, process.env.JWT_SECRET, { expiresIn: '7d' })
    res.json({ token,  username: user.username, email: user.email })

  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Server error' })
  }
}