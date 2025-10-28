import mongoose, { HydratedDocument, Schema } from "mongoose";

export interface user{
    id ? : number,
    name : string ,
    email : string,

}

// HydratedDocument<user> represents a Mongoose document 

export type UserDocument = HydratedDocument<user>;

const UserSchema = new Schema <user>({
    name : {
        type : String , 
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    }

},
{timestamps : true})

const User = mongoose.model<user>('User', UserSchema);
export default User;


