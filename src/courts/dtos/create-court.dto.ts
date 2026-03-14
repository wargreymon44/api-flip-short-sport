import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateCourtDto {
  @IsString()
  @IsNotEmpty()
  courtType: string;

  @IsNumber()
  @Type(() => Number)
  pricePerHour: number;

  @IsString()
  @IsNotEmpty()
  description: string;
}
