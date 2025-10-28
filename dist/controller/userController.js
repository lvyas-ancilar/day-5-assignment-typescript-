"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = void 0;
const User_1 = __importDefault(require("../model/User"));
const createUser = async (req, res) => {
    try {
        const { name, email } = req.body;
        console.log(name, email);
        if (!name || !email) {
            return res.status(400).json({ message: 'Name and email are required.' });
        }
        const newUser = new User_1.default({ name, email });
        const savedUser = await newUser.save();
        console.log(savedUser);
        res.status(201).json(newUser);
    }
    catch (err) {
        return res.status(400).json({
            "message": "Email already exits"
        });
    }
};
exports.createUser = createUser;
