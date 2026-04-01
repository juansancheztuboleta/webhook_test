import { Injectable, OnModuleInit } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { LoggingService } from '../../logging/logging.service';

@Injectable()
export class AxiosLogging implements OnModuleInit {
    constructor(
        private readonly http: HttpService, 
        private readonly logger: LoggingService
    ) { }

    onModuleInit() {
        this.http.axiosRef.interceptors.request.use((config: any) => {
            config.metadata = { start: Date.now() };
            return config;
        });

        this.http.axiosRef.interceptors.response.use(
            (response) => {
                this.logResponse(response);
                return response;
            },
            (error) => {
                this.logError(error);
                return Promise.reject(error);
            }
        );
    }

    private redactHeaders(headers?: Record<string, any>) {
        if (!headers) return undefined;
        const redacted = { ...headers };
        const blacklist = ['authorization', 'cookie', 'set-cookie', 'x-api-key'];
        for (const key of Object.keys(redacted)) {
            if (blacklist.includes(key.toLowerCase())) {
                redacted[key] = '[REDACTED]';
            }
        }
        return redacted;
    }

    private safeBody(body: any) {
        if (body === undefined) return undefined;
        if (typeof body === 'string') return body;
        try {
            return JSON.stringify(body);
        } catch {
            return '[Unserializable Body]';
        }
    }

    private logResponse(response: any) {
        const cfg = response.config || {};
        const req = cfg.headers?.common || {};
        const elapsed = Date.now() - (cfg.metadata?.start ?? Date.now());

        const entry: LogEntry = {
            level: 'INFO',
            operation: 'OUTBOUND_HTTP',
            message: `${cfg.method?.toUpperCase() || 'GET'} ${cfg.url} -> ${response.status}`,
            httpMethod: cfg.method?.toUpperCase(),
            targetUrl: cfg.baseURL ? new URL(cfg.url, cfg.baseURL).toString() : cfg.url,
            requestHeaders: this.redactHeaders(cfg.headers) ? JSON.stringify(this.redactHeaders(cfg.headers)) : '',
            requestBody: this.safeBody(cfg.data) ? JSON.stringify(this.safeBody(cfg.data)) : '',
            responseStatus: response.status?.toString() || '',
            responseHeaders: this.redactHeaders(response.headers) ? JSON.stringify(this.redactHeaders(response.headers)) : '',
            responseBody: this.safeBody(response.data) ? JSON.stringify(this.safeBody(response.data)) : '',
            responseTime: elapsed.toString(),
            responseMessage: response.statusText,
            environment: process.env.NODE_ENV || 'development',
            executionMode: 'OUTBOUND',
            userId: req?.user?.id ? req.user.id.toString() : 'anonymous',
            additionalData: '',
            createdAt: new Date()
        };

        this.logger.log(entry);
    }

    private logError(error: any) {
        const response = error?.response;
        const cfg = (error?.config as any) || {};
        const req = cfg.headers?.common || {};
        const elapsed = Date.now() - (cfg.metadata?.start ?? Date.now());

        const entry: LogEntry = {
            level: 'ERROR',
            operation: 'OUTBOUND_HTTP',
            message: `${cfg.method?.toUpperCase() || 'GET'} ${cfg.url} -> ${response?.status ?? 'NETWORK_ERROR'}`,
            httpMethod: cfg.method?.toUpperCase(),
            targetUrl: cfg?.baseURL ? new URL(cfg.url, cfg.baseURL).toString() : cfg.url,
            requestHeaders: this.redactHeaders(cfg?.headers) ? JSON.stringify(this.redactHeaders(cfg?.headers)) : '',
            requestBody: this.safeBody(cfg?.data) ? JSON.stringify(this.safeBody(cfg?.data)) : '',
            responseStatus: response?.status?.toString() || '',
            responseHeaders: this.redactHeaders(response?.headers) ? JSON.stringify(this.redactHeaders(response?.headers)) : '',
            responseBody: this.safeBody(response?.data) ? JSON.stringify(this.safeBody(response?.data)) : '',
            responseTime: elapsed.toString(),
            responseMessage: response?.statusText || error?.message || 'Request failed',
            environment: process.env.NODE_ENV || 'development',
            executionMode: 'OUTBOUND',
            userId: req?.user?.id ? req.user.id.toString() : 'anonymous',
            additionalData: '',
            createdAt: new Date()
        };

        this.logger.log(entry);
    }
}