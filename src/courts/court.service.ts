import { Injectable } from '@nestjs/common';
import { CreateCourtDto } from './dtos/create-court.dto';
import { PrismaService } from 'src/database/prisma.service';
import { Court } from 'src/database/generated/prisma/client';
import { CloudinaryService } from 'src/shared/upload/cloudinary.service';

@Injectable()
export class CourtService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly cloudinary: CloudinaryService,
  ) {}

  async create(
    createDto: CreateCourtDto,
    file: Express.Multer.File,
  ): Promise<Court> {
    const data = await this.cloudinary.upload(file);
    return this.prismaService.court.create({
      data: {
        courtType: createDto.courtType,
        pricePerHour: createDto.pricePerHour,
        images: data.secure_url,
        description: createDto.description,
      },
    });
  }
  getAllCourt() {
    return this.prismaService.court.findMany();
  }
  getDetailCourt(courtId: string) {
    return this.prismaService.court.findUnique({ where: { courtId } });
  }
}
