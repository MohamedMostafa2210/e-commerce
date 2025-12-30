import {
  Controller,
  Patch,
  Post,
  Req,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AuthGuard, type authRequest } from 'src/common/guards/auth.guard';
import { BrandService } from './brand.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { Brand } from 'src/db/models/brand.model';
import { storage } from 'src/common/utils/upload/upload';
import { Types } from 'mongoose';

@Controller('brand')
export class BrandController {
  constructor(private brandService: BrandService) {}
  @Post()
  @UseGuards(AuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: storage('brand'),
    }),
  )
  async createBrand(@Req() req: authRequest) {
    const data: Partial<Brand> = {
      name: req.body.name,
      createdBy: req.user._id,
      image: req.file?.path as string,
    };

    const brand = await this.brandService.createBrand(data);
    return { message: 'Brand created successfully' };
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: storage('brand'),
    }),
  )
  async updateBrand(@Req() req: authRequest) {
    const brandId = req.params.id as unknown as Types.ObjectId;
    const createdBy = req.user._id;
    const name = req.body.name;
    const image = req.file?.path as string;
    return this.brandService.updateBrand(brandId, createdBy, {
      name,
      image,
    });
  }
}
