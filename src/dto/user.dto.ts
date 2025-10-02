import { IsNotEmpty,IsEmail,IsStrongPassword ,MinLength,MaxLength} from "class-validator";


export class userDto{
    @IsNotEmpty({message:"First name is required"})
    firstname:string;

    @IsNotEmpty({message:"Last name is required"})
    lastname:string;

    @IsNotEmpty({message:"Email is required"})
    @IsEmail({},{message:"Invalid email"})
    email:string;

    @MinLength(5,{message:"Password must be at least 5 characters long"})
    @MaxLength(12,{message:"Password must not be more than 12 characters long"})
    @IsStrongPassword({
        minUppercase:1,
        minLowercase:1,
        minNumbers:1,
        minSymbols:1
    },{message:"Password must contain at least one uppercase letter, one lowercase letter, one number and one symbol"})
    password:string;

}