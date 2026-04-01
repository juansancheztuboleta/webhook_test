import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ApiSettingsModule } from '../api-settings/api-settings.module';
import { EncryptModule } from '../encrypt/encrypt.module';
import { HttpServicesModule } from '../http-services/http-services.module';
import { JwtAuthGuard } from './auth.guard';

@Module({
  imports: [
    JwtModule,
    ApiSettingsModule,
    EncryptModule,
    HttpServicesModule
  ],
  providers: [JwtAuthGuard],
  exports: [JwtAuthGuard, JwtModule],
})
export class AuthModule {}
