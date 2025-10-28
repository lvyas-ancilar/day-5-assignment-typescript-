import mongoose from 'mongoose';

// connecting to mongo db cluster 
const dbConnect = async ()=>{
    try{
        if (!process.env.DATABASE_URL) {
            throw new Error("DATABASE_URL is not defined in environment variables");
        }
        const conn = await mongoose.connect(process.env.DATABASE_URL);
        
        console.log("Mongo db connected")
    }
    catch(error){
        console.log(error)
    }
}

export default dbConnect;