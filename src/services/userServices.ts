import { user } from "../model/User";
import * as UserRepo from "../Database/user_db"
import { logger } from "../utils/logger";

// validation in the service 
export const createUserService = async (data: user) => {
try{
  if (!data.name || !data.email) {
    throw new Error("Name and email are required");
  }
  return await UserRepo.createUser(data); // caling the database 
}catch(err){
    logger.error(`unexpected error occurred ${err}`)
}
};

export const getUserService = async () => {
try{
  const user = await UserRepo.getUser();
  if (!user) throw new Error("Users not found");
  return user;

}
catch(err){
    logger.error(`unable to fetch users ${err}`)
}
};

export const updateUserService = async (id: string, data: Partial<user>) => {
    try{
  return await UserRepo.updateUser(id, data);
    }
    catch(err){
        logger.error(`Something went wrong ${err}`)
    }
};

export const deleteUserService = async (id: string) => {
   try{ 
  return await UserRepo.deleteUser(id);
   }catch(err){
    logger.error(`Something unexpected happen ${err}`)
   }
};
