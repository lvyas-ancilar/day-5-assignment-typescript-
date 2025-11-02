import User, { user as UserType } from "../model/User";
import { logger } from "../utils/logger";

export const createUser = async (data: UserType) => {
  try{
  const user = new User(data);
  return await user.save();  // for post req 
  }catch(err){
    logger.error(`db error ${err}`)
  }
};

export const getUser = async () => {
  try{
  return await User.find();  // to get all user 
  }catch(err){
    logger.error(`db error ${err}`)
  }
};

export const updateUser = async (id: string, data: Partial<UserType>) => {
  try{
  return await User.findByIdAndUpdate(id, data, { new: true }); // update the data
  }catch(err){
    logger.error(`db error ${err}`)
  }
}; 

export const deleteUser = async (id: string) => {
  try{
    return await User.findByIdAndDelete(id);   // delete the data 
  }catch(err){
    logger.error(`db error ${err}`)
  }
  
};  
