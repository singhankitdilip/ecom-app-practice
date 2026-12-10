import express from 'express'
import connectDB from './db/db';

const app = express();
app.use(express.json())

connectDB().then(()=>{
    app.listen(5000,()=>{
        console.log('Server is running on port 5000')
    })
}).catch((error)=>{
  console.log(error)
})

app.get('/health', (req, res) => {
    res.json({status:'ok'})
})