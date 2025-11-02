"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUser = exports.createUser = void 0;
const User_1 = __importDefault(require("../model/User"));
const logger_1 = require("../utils/logger");
const createUser = async (data) => {
    try {
        const user = new User_1.default(data);
        return await user.save(); // for post req 
    }
    catch (err) {
        logger_1.logger.error(`db error ${err}`);
    }
};
exports.createUser = createUser;
const getUser = async () => {
    try {
        return await User_1.default.find(); // to get all user 
    }
    catch (err) {
        logger_1.logger.error(`db error ${err}`);
    }
};
exports.getUser = getUser;
const updateUser = async (id, data) => {
    try {
        return await User_1.default.findByIdAndUpdate(id, data, { new: true }); // update the data
    }
    catch (err) {
        logger_1.logger.error(`db error ${err}`);
    }
};
exports.updateUser = updateUser;
const deleteUser = async (id) => {
    try {
        return await User_1.default.findByIdAndDelete(id); // delete the data 
    }
    catch (err) {
        logger_1.logger.error(`db error ${err}`);
    }
};
exports.deleteUser = deleteUser;
