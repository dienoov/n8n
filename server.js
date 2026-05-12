import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import dotenv from 'dotenv'
import path from "path"
import { fileURLToPath } from "url"
import cookieParser from 'cookie-parser'
import setupSwagger from './swagger.js'

import mainRouter from './routes/main.js'
import userRouter from './routes/user.js'

dotenv.config()
const app = express()

/** middlewares */
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())
app.use(morgan('tiny'))
app.disable('x-powered-by') // less hackers know about our stack

const port = process.env.PORT || 8080

/** Login Routes */
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public/login.html"))
})

/** Api routes */
app.use('/', mainRouter)
app.use('/api/user', userRouter)

/** Uploads Directory */
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")))

// Setup Swagger documentation
setupSwagger(app)

/** start server only when we have valid connection */
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
    console.log(`Swagger docs available at http://localhost:${port}/api-docs`)
})
