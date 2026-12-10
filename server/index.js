import express from 'express'
import connectDB from './db/db';
import allRoutes from "./routes/index"

const PORT = process.env.PORT
const app = express();
app.use(express.json())

connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`)
    })
}).catch((error)=>{
  console.log(error)
})

app.get('/health', (req, res) => {
    res.json({status:'ok'})
})

app.use("/api",allRoutes)