import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { AxiosConfig } from './config/axios.config';
import { LoggingModule } from '../logging/logging.module';
import { AxiosLogging } from './interceptors/axios-logging.interceptor';

@Module({
    imports: [
        HttpModule.registerAsync(AxiosConfig),
        LoggingModule,
    ],
    providers: [AxiosLogging],
    exports: [HttpModule],
})
export class HttpServicesModule {}
