import { Module } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CategoryController } from './category.controller';
import { JwtService as JWT} from '@nestjs/jwt';
import { JwtService } from 'src/common/utils/security/token';
import { UserRepo } from 'src/db/repo/user.repo';
import { UserModel } from 'src/db/models/user.model';
import { CategoryRepo } from 'src/db/repo/category.repo';
import { CategoryModel } from 'src/db/models/category.model';

@Module({
  imports: [UserModel, CategoryModel],
  controllers: [CategoryController],
  providers: [CategoryService, JwtService, JWT, UserRepo, CategoryRepo],
})
export class CategoryModule {}
