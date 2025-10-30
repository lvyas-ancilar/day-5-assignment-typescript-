import express from "express";
import { createUser, deleteUser, getAllUser, updateUser }  from "../controller/userController";

const router = express.Router();


router.post('/users' , createUser)

 router.get('/users/:id', getAllUser)

 router.put('/users/:id', updateUser)

 router.delete('/users/:id', deleteUser)

export default router;