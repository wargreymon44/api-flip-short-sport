import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CloudinaryService } from './cloudinary.service';
import { UploadApiResponse } from 'cloudinary';
import { Public } from 'src/auth/decorators/public.decorator';

@Controller('upload')
export class UploadController {
  constructor(private readonly cloudinaryService: CloudinaryService) {}
  @UseInterceptors(FileInterceptor('image'))
  @Public()
  @Post('photo')
  createCourt(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<UploadApiResponse> {
    return this.cloudinaryService.upload(file);
  }
}
