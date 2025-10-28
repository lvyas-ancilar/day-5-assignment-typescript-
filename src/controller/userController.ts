import {Request , Response} from 'express'
import User , {user, UserDocument} from '../model/User';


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