import { Repository } from "typeorm";
import { User } from "../entity/User.entity.js";

export class userService {
    constructor(private userRepository: Repository<User>) { }

    async findAll(): Promise<User[]>//This function will return a Promise that resolves to an array of User objects.
    {
        return await this.userRepository.find();
    }

    async creteUser(user: User): Promise<User> {
        const newuser = this.userRepository.create(user);
        return await this.userRepository.save(newuser);
    }

    async findById(id: number): Promise<User | null> {
        return await this.userRepository.findOneBy({ id });
    }

    async updateUser(id: number, userData: Partial<User>): Promise<User | null> {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) {
            return null;
        }
        this.userRepository.merge(user, userData);
        return await this.userRepository.save(user);
    }

    async deleteUser(id: number): Promise<boolean> {
        const user = await this.userRepository.delete({ id });
        // if(user.affected===0){
        //     return false;
        // }
        // return true;

        return user.affected !== 0;
        // affected = number of rows actually deleted.
        // If at least 1 row was deleted → returns true.
        // If 0 rows were deleted (meaning no user with that ID exists) → returns false.
    }
}