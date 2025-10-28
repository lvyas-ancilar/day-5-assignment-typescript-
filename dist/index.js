"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const dbConnection_1 = __importDefault(require("./config/dbConnection"));
const app = (0, express_1.default)();
dotenv_1.default.config();
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
app.use(express_1.default.json());
// connecting to mongo db cluster
(0, dbConnection_1.default)();
const PORT = process.env.PORT;
app.get('/', (req, res) => {
    res.json({
        "message": "hello"
    });
});
app.use('/', userRoutes_1.default);
app.listen(PORT, () => {
    console.log(`running on port ${PORT}`);
});
