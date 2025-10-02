import * as express from 'express';
import { Request, Response} from 'express';
import {UserController}from "../controller/user.controller.js" ;
import { userDto } from '../dto/user.dto.js';
import { uservalidator } from '../middleware/user.validator.js';

const router=express.Router();

  router.get("/users",UserController.getallUser)
  router.post("/user",uservalidator(userDto),UserController.createUser)
  router.get("/user/:id",UserController.getUserById)
  router.put("/user/:id",UserController.updateUser)
  router.delete("/user/:id",UserController.deleteUser)

  router.get("/user" ,(req:Request,res:Response)=>{
    res.send("Hello World!")
});
export  {router as userRouter};