import express from 'express';
import {Router} from 'express';
import dotenv from 'dotenv'
import dbConnect from './config/dbConnection';
const app  = express()
dotenv.config()

 import userRoute from './routes/userRoutes'
app.use(express.json())

// connecting to mongo db cluster
dbConnect()

const PORT = process.env.PORT

app.get('/' , (req,res)=>{
    res.json({
        "message" :"hello"
    })
})


 app.use('/' , userRoute)


app.listen(PORT , ()=>{
    console.log(`running on port ${PORT}`)
})

