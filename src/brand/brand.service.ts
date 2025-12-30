import { BadRequestException, Injectable } from "@nestjs/common";
import { Types } from "mongoose";
import { Brand, BrandDucument } from "src/db/models/brand.model";
import { BrandRepo } from "src/db/repo/brand.repo";
import fs from "fs/promises"; 

@Injectable()
export class BrandService {
    constructor(private readonly brandRepo: BrandRepo){}

    async createBrand(data: Partial<Brand>){
        const isBrandExists = await this.brandRepo.findOne({
            filter: {name: data.name}
        });

        if(!isBrandExists){
            throw new BadRequestException("Brand already exists");
        }

        const brand = await this.brandRepo.create({data});
        return brand;


    }

    async updateBrand(barndId: Types.ObjectId, createdBy:Types.ObjectId, data: Partial<Brand>){
        const brand = await this.brandRepo.findOne({
            filter:{
                _id: barndId,
                createdBy: createdBy
            }
        });
        if(!brand){
            throw new BadRequestException("Brand not found");
        }

        if(data.name && data.name !== brand.name){
            const isBrandExists = await this.brandRepo.findOne({
                filter: {name: data.name}
            });
            if(isBrandExists){
                throw new BadRequestException("Brand already exists");
            }
            brand.name = data.name;
        }

        if(data.image){
            if(brand.image){
                await fs.unlink(brand.image);
            }
            brand.image = data.image;
        }

        await brand.save();
        return brand;
        
    }
}