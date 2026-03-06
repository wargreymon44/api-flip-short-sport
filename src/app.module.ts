import { Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module';
import { DatabaseModule } from './database/database.module';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './auth/guards/auth.guard';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { SecurityModule } from './shared/security/security.module';
import { AuthTokenService } from './flat/shared/security/services/auth-token/auth-token.service';

@Module({
  imports: [ConfigModule, DatabaseModule, AuthModule, UserModule, SecurityModule],
  providers: [{ provide: APP_GUARD, useClass: AuthGuard }, AuthTokenService],
})
export class AppModule {}
