import { Request, Response } from "express";
import * as UserService from "../services/userServices";
import { logger } from "../utils/logger";
import {createUserService} from '../services/userServices'


// the controller will take the request and then call the service (pass onm the req to service)
// and then whatever service returns , it will return it to the client as response or else 
// will go in catch and do the needfull


export const createUser = async (req: Request, res: Response) => {
  try {
    logger.info("post request has been hit ")
    const result = await createUserService(req.body); // calling the service 
    res.status(201).json({
      message : "user created successfully" ,
      result : result
    });
    logger.info(`user has been created ${result}`)
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getAllUser = async (req: Request, res: Response) => {
  try {
    const result = await UserService.getUserService();
    res.status(200).json(result);
  } catch (err: any) {
    res.status(404).json({ message: err.message });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    if(req.params.id === undefined) return res.json({"message" : "invalid"})
    const result = await UserService.updateUserService(req.params.id, req.body);
    res.status(200).json({message : "user updated successfully" , result : result});
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    if(req.params.id === undefined) return res.json({"message" : "invalid"})
    await UserService.deleteUserService(req.params.id);

    res.status(204).json({message : "user deleted sucessfully"});
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
