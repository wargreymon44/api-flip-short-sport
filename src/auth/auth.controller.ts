import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dtos/register.dto';
import { LoginDto } from './dtos/login.dto';
import { User } from 'src/database/generated/prisma/client';
import { Public } from './decorators/public.decorator';
import { CurrentUser } from './decorators/current.user.decorator';
import type { JwtPayload } from './types/jwt-payload.type';
import { UserWithoutPassword } from 'src/user/types/user.type';
import { ResponseMessage } from 'src/common/pipes/decorators/message-response.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ResponseMessage('Account created successfully')
  @Public()
  @Post('register')
  async register(@Body() registerDto: RegisterDto): Promise<void> {
    await this.authService.register(registerDto);
  }

  @Public()
  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(
    @Body() loginDto: LoginDto,
  ): Promise<{ accessToken: string; user: Omit<User, 'password'> }> {
    return this.authService.login(loginDto);
  }

  @Get('me')
  async getCurrentUser(
    @CurrentUser() user: JwtPayload,
  ): Promise<UserWithoutPassword> {
    return this.authService.getCurrentUser(user.sub);
  }
}
