type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH'
type LogLevel = 'INFO' | 'WARNING' | 'ERROR';

interface LogEntry {
    level: LogLevel;
    operation: string;
    message: string;
    httpMethod: string;
    targetUrl: string;
    requestHeaders: string;
    requestBody: string;
    responseStatus: string;
    responseHeaders: string;
    responseBody: string;
    responseTime: string;
    responseMessage: string;
    environment: string;
    executionMode: string;
    userId: string;
    additionalData: string;
    createdAt: Date;
}