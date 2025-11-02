import { $log } from "@tsed/logger";

$log.level = "info" , "warn" , "error" , "debug"; 

export const logger = {
  info: (msg: string) => $log.info(msg),
  error: (msg: string) => $log.error(msg),
  warn: (msg: string) => $log.warn(msg),
  debug: (msg: string) => $log.debug(msg),
};


