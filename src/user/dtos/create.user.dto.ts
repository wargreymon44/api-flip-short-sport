import {
  IsAlphanumeric,
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';
import { Trim } from 'src/common/pipes/decorators/trim.decorator';

export class CreateUserDto {
  @IsEmail({}, { message: 'Invalid email address' })
  @IsString({ message: 'Email must ba a string' })
  @IsNotEmpty({ message: 'Email is a require' })
  @Trim()
  email: string;

  @MinLength(6, { message: 'Password must have at least 6 characters' })
  @IsAlphanumeric('en-US', {
    message: 'Password can contain only number and letter',
  })
  @IsString({ message: 'Password must be a sting' })
  @IsNotEmpty({ message: 'Password is required' })
  @Trim()
  password: string;

  @IsString({ message: 'First name must be a string' })
  @IsNotEmpty({ message: 'First name is required' })
  @Trim()
  firstName: string;

  @IsString({ message: 'Last name must be a string' })
  @IsNotEmpty({ message: 'Last name is required' })
  @Trim()
  lastName: string;
}
