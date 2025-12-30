import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { UserModel } from 'src/db/models/user.model';
import { CategoryModel } from 'src/db/models/category.model';
import { BrandModel } from 'src/db/models/brand.model';
import { ProductModel } from 'src/db/models/product.model';
import { JwtService as JWT } from '@nestjs/jwt';
import { JwtService } from 'src/common/utils/security/token';
import { UserRepo } from 'src/db/repo/user.repo';
import { CategoryRepo } from 'src/db/repo/category.repo';
import { BrandRepo } from 'src/db/repo/brand.repo';
import { ProductRepo } from 'src/db/repo/product.repo';

@Module({
  imports: [UserModel, CategoryModel, BrandModel, ProductModel],
  controllers: [ProductController],
  providers: [ProductService, JWT, JwtService, UserRepo, CategoryRepo, BrandRepo, ProductRepo],
})
export class ProductModule {}
