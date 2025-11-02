"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const logger_1 = require("@tsed/logger");
logger_1.$log.level = "info", "warn", "error", "debug";
exports.logger = {
    info: (msg) => logger_1.$log.info(msg),
    error: (msg) => logger_1.$log.error(msg),
    warn: (msg) => logger_1.$log.warn(msg),
    debug: (msg) => logger_1.$log.debug(msg),
};
