import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import bodyParser from 'body-parser'
import router from './routes/userRoute.js'
const app=express()

dotenv.config()
app.use(bodyParser.json())
app.use('/api',router)
const MONGO_URI=process.env.MONGO_URI || "mongodb://localhost:27017/"
const PORT=process.env.PORT|| 8000

//Mongodb connection
mongoose.connect(MONGO_URI)
.then(()=>{
    console.log("MongoDB connected Successfully and server started ....!")
    app.listen(process.env.PORT,()=>{ 
    console.log("Server Started")
})
})
.catch(()=>{
    console.log("MongoDb connection Failed")
})

app.get('/users', async (req,res)=>{

})