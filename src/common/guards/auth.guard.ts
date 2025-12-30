import { BadRequestException, CanActivate, ExecutionContext } from "@nestjs/common";
import { Request } from "express";
import { HydratedDocument, Mongoose, Types } from "mongoose";
import { JwtService } from "../utils/security/token";
import { UserRepo } from "src/db/repo/user.repo";
import { User } from "src/db/models/user.model";

export interface authRequest extends Request{
    user: HydratedDocument<User>;
} 

export class AuthGuard implements CanActivate{
    constructor(
        private readonly jwtService: JwtService,
        private readonly userRepo: UserRepo
        
    ) {}
    async canActivate(context: ExecutionContext): Promise<boolean>{
        try {
            const req: authRequest = context.switchToHttp().getRequest();
            const auth = req.headers.authorization;
            if(!auth?.startsWith(process.env.BEARER_TOKEN as string)){
                throw new BadRequestException("Unauthorized");
            }
            const token = auth.split(" ")[1];
                        
            const payload:{
                _id: Types.ObjectId;
                email: string;
            } = await this.jwtService.verifyToken({
                token,
                options:{
                    secret: process.env.JWT_SECRET_KEY as string
                }
            }) 
            

            const user = await this.userRepo.findById({
                id: payload._id
            });
            if(!user){
                throw new BadRequestException("User not found");
            }
            if(!user.isEmailVerified){
                throw new BadRequestException("User not confirmed");
            }
            req.user = user;
            return true;
            
            
        } catch (error) {
            throw new BadRequestException(
                 error.message
            )
        }

    }
}