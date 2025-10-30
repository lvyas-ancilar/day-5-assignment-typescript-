import {Request , Response} from 'express'
import User , {user, UserDocument} from '../model/User';
import {$log} from 'ts-log-debug'

export  const createUser = async (req : Request,res : Response)  => {
    try {
        const { name, email } = req.body;
        console.log(name , email);
        if (!name || !email) {
            return res.status(400).json({ message: 'Name and email are required.' });
        }

        const newUser: UserDocument = new User({ name, email });
        const savedUser = await newUser.save();
        console.log(savedUser)
        res.status(201).json(newUser);
    } catch (err: any) {
         return res.status(400).json({
            "message" : "Email already exits"
         })
    }
};


export const getAllUser = async(req : Request , res : Response)=>{
    try{
        const users: user[] = await User.find();
        res.status(200).json(users);
    }catch(err){
        $log.warn("unable to fetch user")
        console.log(err)
        return res.status(400).json({"message" : "Something went wrong"})
    }
}


export const updateUser = async(req : Request , res : Response)=>{
    try{
        const { id } = req.params; // user id from the url params 
        const updatedData: Partial<user> = req.body; 

        const user  = await User.findByIdAndUpdate(id , updatedData);
        console.log(user)
         if (!user) {
      return res.status(404).json({ message: 'User not found' });
      
    }

    res.status(200).json(user);
    }catch(err){
        console.log(err);
    }
}

export const deleteUser = async(req:Request , res:Response)=>{
    try{
        const { id } = req.params; 

    const deletedItem = await User.findByIdAndDelete(id); 
    if (!deletedItem) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ message: 'User deleted successfully', user: deletedItem });
    }catch(err){
        console.log(err)
    }
}