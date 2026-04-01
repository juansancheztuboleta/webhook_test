import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Logs } from './entity/logging.entity';
import { Repository } from 'typeorm';

@Injectable()
export class LoggingService  {
    constructor(
        @InjectRepository(Logs)
        private readonly logsRepository: Repository<Logs>,
    ) {}

    private consoleEnabled = true;

    log(entry: LogEntry) {
        const levelMap: Record<LogLevel, 'INFO' | 'WARNING' | 'ERROR'> = {
            INFO: 'INFO',
            WARNING: 'WARNING',
            ERROR: 'ERROR',
        };

        const logEntity = this.logsRepository.create({
            level: levelMap[entry.level],
            operation: entry.operation,
            message: entry.message,
            httpMethod: entry.httpMethod,
            targetUrl: entry.targetUrl,
            requestHeaders: entry.requestHeaders,
            requestBody: entry.requestBody,
            responseStatus: entry.responseStatus,
            responseHeaders: entry.responseHeaders,
            responseBody: entry.responseBody,
            responseTime: entry.responseTime,
            responseMessage: entry.responseMessage,
            environment: entry.environment,
            executionMode: entry.executionMode,
            userId: entry.userId,
            additionalData: entry.additionalData,
            apiName: 'API_CATALOG',
        });

        if (this.consoleEnabled) {
            console.log(`level: ${entry.level},operation: ${entry.operation}, , message: ${entry.message},httpMethod: ${entry.httpMethod} targetUrl: ${entry.targetUrl},`);
        }

        this.logsRepository.save(logEntity).catch(err => {
            console.error('Failed to save log entry to database:', err);
        });
    }
}
