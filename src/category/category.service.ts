import { Injectable } from '@nestjs/common';
import { Category } from 'src/db/models/category.model';
import { CategoryRepo } from 'src/db/repo/category.repo';

@Injectable()
export class CategoryService {
    constructor(private readonly categoryRepo: CategoryRepo) {}

    async createCategory(data: Partial<Category>){
        const isCategoryExists = await this.categoryRepo.findOne({
            filter: {name: data.name}
        });

        if(isCategoryExists){
            throw new Error("Category already exists");
        }

        const category = await this.categoryRepo.create({data});
        return category;
    }

    async findAllCategories(){
        const data =  this.categoryRepo.find({});
        return data;
    }
  
}
