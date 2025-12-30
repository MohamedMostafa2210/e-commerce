import { IsEmail, IsInt, IsNotEmpty, IsString, IsStrongPassword, Min } from "class-validator";

export class signUpDTO {
    @IsNotEmpty()
    @IsString()
    firstName: string;

    
    @IsNotEmpty()
    @IsString()
    lastName: string;


    @IsNotEmpty()
    @IsEmail()
    email: string;
    
    
    @IsNotEmpty()
    @IsStrongPassword({
        minLength:8,
        minLowercase:1,
        minUppercase:1,
        minNumbers:1,
        minSymbols:1
    })
    password: string;
    
    
    
    @IsNotEmpty()
    @IsStrongPassword({
        minLength:8,
        minLowercase:1,
        minUppercase:1,
        minNumbers:1,
        minSymbols:1
    })
    confirmPassword: string;

    @IsNotEmpty()
    @IsString()
    phoneNumber: string;

    @IsInt()
    @Min(10)
    @IsNotEmpty()
    age: number;

    @IsNotEmpty()
    @IsString()
    gender: string;
}