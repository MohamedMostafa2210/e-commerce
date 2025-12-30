import { BadRequestException, Injectable, Type } from '@nestjs/common';
import { Types } from 'mongoose';
import { ProductDocument } from 'src/db/models/product.model';
import { BrandRepo } from 'src/db/repo/brand.repo';
import { CategoryRepo } from 'src/db/repo/category.repo';
import { ProductRepo } from 'src/db/repo/product.repo';

@Injectable()
export class ProductService {
    constructor(
        private readonly productRepo: ProductRepo,
        private readonly brandRepo: BrandRepo,
        private readonly categoryRepo: CategoryRepo,
    ) {}
    async createProduct(data: Partial<ProductDocument>){
        const [category, brand] = await Promise.all([
            this.categoryRepo.findById({
                id: data.category as Types.ObjectId,
            }),
            this.brandRepo.findById({
                id: data.brand as Types.ObjectId,
            })
        ]);

        if (!category) {
            throw new BadRequestException('Category not found');
        }

        if (!brand) {
            throw new BadRequestException('Brand not found');
        }
        return await this.productRepo.create({data});
    }
}
