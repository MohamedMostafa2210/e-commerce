import { Module } from "@nestjs/common";
import { BrandController } from "./brand.controller";
import { BrandService } from "./brand.service";
import { JwtService } from "src/common/utils/security/token";
import { JwtService as JWT } from "@nestjs/jwt";
import { UserRepo } from "src/db/repo/user.repo";
import { UserModel } from "src/db/models/user.model";
import { BrandModel } from "src/db/models/brand.model";
import { BrandRepo } from "src/db/repo/brand.repo";

@Module({
    imports: [UserModel, BrandModel],
    controllers: [BrandController],
    providers: [BrandService, JwtService, JWT, UserRepo, BrandRepo],
})
export class BrandModule {}