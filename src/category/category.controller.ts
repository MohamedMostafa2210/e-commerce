import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  UseInterceptors,
  Req,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { AuthGuard, type authRequest } from 'src/common/guards/auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { storage } from 'src/common/utils/upload/upload';
import { Category } from 'src/db/models/category.model';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post('create-category')
  @UseGuards(AuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: storage('category'),
    }),
  )
  async createCategory(@Req() req: authRequest) {
    const data: Partial<Category> = {
      name: req.body.name,
      createdBy: req.user._id,
      image: req.file?.path as string,
    };
    return {
      data: await this.categoryService.createCategory(data),
    };
  }

  @Get('get-all-category')
  async findAll() {
    return {data: await this.categoryService.findAllCategories()};
  }
}
