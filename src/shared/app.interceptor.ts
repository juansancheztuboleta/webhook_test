import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { LoggingService } from '../logging/logging.service';

@Injectable()
export class RequestInterceptor implements NestInterceptor {
  constructor(
    private readonly loggingService: LoggingService,
  ) { }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const start = Date.now();

    const isHttp = context.getType() === 'http';
    const req = isHttp ? context.switchToHttp().getRequest() : null;

    const httpMethod = req?.method ?? '-';
    const path = req?.originalUrl ?? req?.url ?? '-';
    const requestId = req?.headers?.['x-request-id'] ?? req?.requestId ?? '-';

    const handlerName = context.getHandler()?.name ?? 'handler';
    return next.handle().pipe(
      tap(() => {
        this.loggingService.log({
          level: 'INFO',
          operation: handlerName,
          message: `SUCCESS ${handlerName} requestId=${requestId} ms=${Date.now() - start} path=${path}`,
          httpMethod,
          targetUrl: path,
          requestHeaders: JSON.stringify(req?.headers ?? {}),
          requestBody: JSON.stringify(req?.body ?? {}),
          responseStatus: '200',
          responseHeaders: '',
          responseBody: '',
          responseTime: (Date.now() - start).toString(),
          responseMessage: 'OK',
          environment: process.env.NODE_ENV || 'development',
          executionMode: 'API',
          userId: req?.user?.id ? req.user.id.toString() : 'anonymous',
          additionalData: '',
          createdAt: new Date()
        });
      }),
      catchError((err) => {
        this.loggingService.log({
          level: 'ERROR',
          operation: handlerName,
          message: `ERROR ${handlerName} requestId=${requestId} ms=${Date.now() - start} path=${path} error=${err.message}`,
          httpMethod,
          targetUrl: path,
          requestHeaders: JSON.stringify(req?.headers ?? {}),
          requestBody: JSON.stringify(req?.body ?? {}),
          responseStatus: err.status?.toString() || '500',
          responseHeaders: '',
          responseBody: '',
          responseTime: (Date.now() - start).toString(),
          responseMessage: err.message,
          environment: process.env.NODE_ENV || 'development',
          executionMode: 'API',
          userId: req?.user?.id ? req.user.id.toString() : 'anonymous',
          additionalData: '',
          createdAt: new Date()
        });
        return throwError(() => err);
      }),
    );
  }
}
