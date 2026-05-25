import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './db/db-con.js'
import { todoRouter } from './routes/todo.routes.js'

dotenv.config()
const app = express()

//middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

connectDB();

app.use('/api/tasks', todoRouter);
app.get('/', (req, res) => {
    res.send('task manager API is running...')
})

const port = process.env.PORT || 5000

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})
