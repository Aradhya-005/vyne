import jwt from 'jsonwebtoken'

//next param tells express that this is valid req , pass it to next func
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({ message: 'No token provided' })
  }
  // seperate Bearer and token and take token
  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
      // decoded.id is the user's id you stored inside the token during signup
    req.userId = decoded.id
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' })
  }
}

export default authMiddleware