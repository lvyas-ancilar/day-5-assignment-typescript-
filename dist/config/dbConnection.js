"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
// connecting to mongo db cluster 
const dbConnect = async () => {
    try {
        if (!process.env.DATABASE_URL) {
            throw new Error("DATABASE_URL is not defined in environment variables");
        }
        const conn = await mongoose_1.default.connect(process.env.DATABASE_URL);
        console.log("Mongo db connected");
    }
    catch (error) {
        console.log(error);
    }
};
exports.default = dbConnect;
