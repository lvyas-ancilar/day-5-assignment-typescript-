import dotenv from 'dotenv'
dotenv.config()
import express from 'express';
import dbConnect from './config/dbConnection';
import userRoute from './routes/userRoutes'


const app  = express()

app.use(express.json()) // for parsing the json data coming from the client/frontend

// connecting to mongo db cluster
dbConnect()


const PORT = process.env.PORT || 3000


app.use('/' , userRoute) // routing 


app.listen(PORT , ()=>{
    console.log(`running on port ${PORT}`)
})

