import { Module } from '@nestjs/common';
import { ExampleService } from './example.service';
import { ExampleController } from './example.controller';
import { AuthModule } from '../auth/auth.module';
import { LoggingModule } from '../logging/logging.module';
import { ExceptionsModule } from '../exceptions/exceptions.module';
import { ApiSettingsModule } from '../api-settings/api-settings.module';
import { EncryptModule } from '../encrypt/encrypt.module';
import { HttpServicesModule } from '../http-services/http-services.module';
import { SoapClientFactory } from '../shared/soap-factory.service';

@Module({
    imports: [
        AuthModule,
        LoggingModule,
        ExceptionsModule,
        ApiSettingsModule,
        EncryptModule,
        HttpServicesModule
    ],
    providers: [ExampleService, SoapClientFactory],
    controllers: [ExampleController]
})
export class ExampleModule { }
