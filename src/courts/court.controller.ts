import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { CreateCourtDto } from './dtos/create-court.dto';
import { Public } from 'src/auth/decorators/public.decorator';
import { CourtService } from './court.service';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('court')
export class CourtController {
  constructor(private readonly courtService: CourtService) {}
  @UseInterceptors(FileInterceptor('image'))
  @Public()
  @Post()
  court(
    @Body() createCourtDto: CreateCourtDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.courtService.create(createCourtDto, file);
  }

  @Public()
  @Get()
  getAllCourt() {
    return this.courtService.getAllCourt();
  }
  @Public()
  @Get('/detail/:courtId')
  getDetailCourt(@Param('courtId', ParseUUIDPipe) courtId: string) {
    return this.courtService.getDetailCourt(courtId);
  }
}
