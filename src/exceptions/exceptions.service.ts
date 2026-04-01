import { Injectable, HttpException } from '@nestjs/common';
import { LoggingService } from '../logging/logging.service';
import { ExceptionMap } from './types/exception-denition.types';
import { ApiLogThrowError, ApiThrowError } from './types/exception-api-errors.types';
import { NOTFOUND } from 'dns';

@Injectable()
export class ExceptionsService {
    constructor(private readonly logging: LoggingService) { }

    private readonly exceptionMap: ExceptionMap = {
        INTERNAL_ERROR: {
            level: 'ERROR',
            operation: 'General operation',
            message: 'Unexpected error occurred.',
            responseStatus: 500,
            code: 'INTERNAL_ERROR',
        },
        SOAP_ERROR: {
            level: 'ERROR',
            operation: 'SOAP communication request',
            message: 'SOAP service error',
            responseStatus: 502,
            code: 'SOAP_ERROR',
        },
        SOAP_EXCEPTION: {
            level: 'ERROR',
            operation: 'SOAP request processing',
            message: 'SOAP service exception: An error occurred while processing the SOAP request.',
            responseStatus: 502,
            code: 'SOAP_EXCEPTION',
        },
        REST_ERROR: {
            level: 'ERROR',
            operation: 'REST communication request',
            message: 'REST service error',
            responseStatus: 502,
            code: 'REST_ERROR',
        },
        REST_EXCEPTION: {
            level: 'ERROR',
            operation: 'REST request processing',
            message: 'REST service exception: An error occurred while processing the REST request.',
            responseStatus: 502,
            code: 'SOAP_EXCEPTION',
        },
        GATEWAY_TIMEOUT: {
            level: 'ERROR',
            operation: 'Request processing',
            message: 'The request has timed out.',
            responseStatus: 504,
            code: 'GATEWAY_TIMEOUT',
        },
        BAD_REQUEST: {
            level: 'ERROR',
            operation: 'Request validation',
            message: 'The request is invalid or malformed.',
            responseStatus: 400,
            code: 'BAD_REQUEST',
        },
        UNAUTHORIZED: {
            level: 'ERROR',
            operation: 'Authentication',
            message: 'Authentication failed. Please check your credentials.',
            responseStatus: 401,
            code: 'UNAUTHORIZED',
        },
        FORBIDDEN: {
            level: 'ERROR',
            operation: 'Access control',
            message: 'Access denied. You do not have permission to access this resource.',
            responseStatus: 403,
            code: 'FORBIDDEN',
        },
        NOT_FOUND: {
            level: 'ERROR',
            operation: 'Resource lookup',
            message: 'The requested resource was not found.',
            responseStatus: 404,
            code: 'NOT_FOUND',
        },
        METHOD_NOT_ALLOWED: {
            level: 'ERROR',
            operation: 'HTTP method validation',
            message: 'The HTTP method is not allowed for this endpoint.',
            responseStatus: 405,
            code: 'METHOD_NOT_ALLOWED',
        },
        REQUEST_TIMEOUT: {
            level: 'ERROR',
            operation: 'Request processing',
            message: 'The request has timed out.',
            responseStatus: 408,
            code: 'REQUEST_TIMEOUT',
        },
    };

    throw(code: string, details?: ApiThrowError): never {
        const err = new Error(code);
        (err as any).cause = { code, details };
        err.name = code;
        throw err;
    }

    logAndThrow(code: string, details?: ApiLogThrowError, httpMethod?: string, path?: string): never {
        const def = this.exceptionMap[code] ?? this.exceptionMap.INTERNAL_ERROR;

        const message = def.message;
        const body = {
            error: code,
            message,
            path,
            details,
        };

        this.logging.log({
            level: def.level,
            operation: def.operation,
            message,
            httpMethod,
            targetUrl: path,
            requestHeaders: '-' as string,
            requestBody: '-' as string,
            responseStatus: def.responseStatus.toString(),
            responseHeaders: '-' as string,
            responseBody: JSON.stringify(body),
            responseTime: '0' as string,
            responseMessage: message,
            environment: 'production',
            executionMode: 'standard',
            userId: 'system',
            additionalData: '',
        } as any);

        throw new HttpException(body, def.responseStatus);
    }
}
