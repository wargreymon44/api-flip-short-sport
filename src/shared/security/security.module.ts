import { Module } from '@nestjs/common';
import { BcryptService } from './services/bcrypt.service';
import { AuthTokenService } from 'src/flat/shared/security/services/auth-token/auth-token.service';

@Module({
  providers: [BcryptService, AuthTokenService],
  exports: [BcryptService, AuthTokenService],
})
export class SecurityModule {}
