import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { PersistenceModule } from './persistence/persistence.module';
import { LoggingModule } from './logging/logging.module';
import { ExceptionsModule } from './exceptions/exceptions.module';
import { ApiSettingsModule } from './api-settings/api-settings.module';
import { EncryptModule } from './encrypt/encrypt.module';
import { HttpServicesModule } from './http-services/http-services.module';
import { ExampleModule } from './example/example.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PersistenceModule,
    HealthModule,
    ApiSettingsModule,
    EncryptModule,
    LoggingModule,
    ExceptionsModule,
    HttpServicesModule,
    AuthModule,
    ExampleModule,
  ],
})
export class AppModule { }
