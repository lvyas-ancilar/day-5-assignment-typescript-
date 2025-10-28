import express from "express";
import { createUser }  from "../controller/userController";

const router = express.Router();


router.post('/users' , createUser)

// router.get('/users/:id', )

// router.put('/users/:id',)

// router.delete('/users/:id', )

export default router;