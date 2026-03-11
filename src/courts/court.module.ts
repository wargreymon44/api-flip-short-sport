import { Module } from '@nestjs/common';
import { CourtService } from './court.service';
import { CourtController } from './court.controller';
import { UploadModule } from 'src/shared/upload/upload.module';

@Module({
  imports: [UploadModule],
  providers: [CourtService],
  controllers: [CourtController],
})
export class CourtModule {}
