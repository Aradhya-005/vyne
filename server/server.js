import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import linkRouter from './routes/links.js'

const app = express()

app.use(cors())
app.use(express.json())
//below app.use , pass any request that starts with /api/auth, hand it to authRoutes to handle.
app.use('/api/auth', authRoutes)
app.use('/api/links',linkRouter)


app.get('/', (req, res) => {
  res.json('Vyne server running!')
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))