import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsString({ message: 'Email must ba a string' })
  @IsNotEmpty({ message: 'Email is a require' })
  email: string;

  @IsString({ message: 'Password must be a sting' })
  @IsNotEmpty({ message: 'Password is required' })
  password: string;
}
