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
exports.deleteUserService = exports.updateUserService = exports.getUserService = exports.createUserService = void 0;
const UserRepo = __importStar(require("../Database/user_db"));
const logger_1 = require("../utils/logger");
// validation in the service 
const createUserService = async (data) => {
    try {
        if (!data.name || !data.email) {
            throw new Error("Name and email are required");
        }
        return await UserRepo.createUser(data); // caling the database 
    }
    catch (err) {
        logger_1.logger.error(`unexpected error occurred ${err}`);
    }
};
exports.createUserService = createUserService;
const getUserService = async () => {
    try {
        const user = await UserRepo.getUser();
        if (!user)
            throw new Error("Users not found");
        return user;
    }
    catch (err) {
        logger_1.logger.error(`unable to fetch users ${err}`);
    }
};
exports.getUserService = getUserService;
const updateUserService = async (id, data) => {
    try {
        return await UserRepo.updateUser(id, data);
    }
    catch (err) {
        logger_1.logger.error(`Something went wrong ${err}`);
    }
};
exports.updateUserService = updateUserService;
const deleteUserService = async (id) => {
    try {
        return await UserRepo.deleteUser(id);
    }
    catch (err) {
        logger_1.logger.error(`Something unexpected happen ${err}`);
    }
};
exports.deleteUserService = deleteUserService;
