"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getAllUser = exports.createUser = void 0;
const UserService = __importStar(require("../services/userServices"));
const logger_1 = require("../utils/logger");
const userServices_1 = require("../services/userServices");
// the controller will take the request and then call the service (pass onm the req to service)
// and then whatever service returns , it will return it to the client as response or else 
// will go in catch and do the needfull
const createUser = async (req, res) => {
    try {
        logger_1.logger.info("post request has been hit ");
        const result = await (0, userServices_1.createUserService)(req.body); // calling the service 
        res.status(201).json({
            message: "user created successfully",
            result: result
        });
        logger_1.logger.info(`user has been created ${result}`);
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
};
exports.createUser = createUser;
const getAllUser = async (req, res) => {
    try {
        const result = await UserService.getUserService();
        res.status(200).json(result);
    }
    catch (err) {
        res.status(404).json({ message: err.message });
    }
};
exports.getAllUser = getAllUser;
const updateUser = async (req, res) => {
    try {
        if (req.params.id === undefined)
            return res.json({ "message": "invalid" });
        const result = await UserService.updateUserService(req.params.id, req.body);
        res.status(200).json({ message: "user updated successfully", result: result });
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
};
exports.updateUser = updateUser;
const deleteUser = async (req, res) => {
    try {
        if (req.params.id === undefined)
            return res.json({ "message": "invalid" });
        await UserService.deleteUserService(req.params.id);
        res.status(204).json({ message: "user deleted sucessfully" });
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
};
exports.deleteUser = deleteUser;
