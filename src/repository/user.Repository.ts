import { userService } from "../services/user.service.js";
import { datasource } from "../config/data-source.js";
import { User } from "../entity/User.entity.js";

export const userRepository =new userService(
    datasource.getRepository(User)
)

