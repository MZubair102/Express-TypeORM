import { User } from "../entity/User.entity.js";
import { datasource } from "../config/data-source.js";
import { Request, Response } from "express";
import handleresponse from "../utils/utils.js";
import { userRepository } from "../repository/user.Repository.js";


export class UserController {
    static async getallUser(req:Request,res:Response){
        const users=await userRepository.findAll()
        // const userrepository=datasource.getRepository(User);
        // const users=await userrepository.find();
        handleresponse(res,200,"All User Find",users);
    }
    static async createUser(req:Request,res:Response){
        const user=await userRepository.creteUser(req.body);
        handleresponse(res,201,"User Creted",user);
        // const userrepository=datasource.getRepository(User);
        // const newUser=userrepository.create(req.body);
        // const savedUser=await userrepository.save(newUser);
        
    }
    static async getUserById(req:Request,res:Response){
        const user=await userRepository.findById(Number(req.params.id));
        handleresponse(res,200,"User Found",user);
    }
    static async updateUser(req:Request,res:Response){
        const updateuser=await userRepository.updateUser(Number(req.params.id),req.body);
        handleresponse(res,200,"User Updated",updateuser);
    }
    static async deleteUser(req:Request,res:Response){
        const deleteuser=await userRepository.deleteUser(Number(req.params.id));
        handleresponse(res,200,"User Deleted",deleteuser);
    }
}
