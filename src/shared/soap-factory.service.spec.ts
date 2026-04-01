import { ExecutionContext, CallHandler } from '@nestjs/common';
import { of, throwError, lastValueFrom } from 'rxjs';
import { LoggingService } from '../logging/logging.service';
import { RequestInterceptor } from './app.interceptor';

describe('RequestInterceptor', () => {
  let loggingService: jest.Mocked<LoggingService>;
  let interceptor: RequestInterceptor;

  beforeEach(() => {
    loggingService = { log: jest.fn() } as any;
    interceptor = new RequestInterceptor(loggingService);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  const createHttpContext = (req: any): Partial<ExecutionContext> => {
    return {
      getType: jest.fn(() => 'http'),
      switchToHttp: jest.fn(() => ({
        getRequest: jest.fn(() => req),
      })),
      getHandler: jest.fn(() => ({ name: 'testHandler' })),
    } as any;
  };

  it('should be defined', () => {
    expect(interceptor).toBeDefined();
  });

  it('loggea INFO success', async () => {
    const nowSpy = jest.spyOn(Date, 'now');
    nowSpy.mockImplementationOnce(() => 1000); 
    nowSpy.mockImplementation(() => 1005);

    const req = {
      method: 'GET',
      originalUrl: '/v1/conf',
      headers: { 'x-request-id': 'abc-123' },
    };
    const ctx = createHttpContext(req);
    const next: CallHandler = { handle: () => of({ ok: true }) };

    const res = await lastValueFrom(interceptor.intercept(ctx as any, next));

    expect(res).toEqual({ ok: true });
    expect(loggingService.log).toHaveBeenCalledTimes(1);
    expect(loggingService.log).toHaveBeenCalledWith(
      expect.objectContaining({
        httpMethod: 'GET',
        level: 'INFO',
        status_response: 200,
        message: expect.stringContaining('OK testHandler'),
      })
    );
    const msg = (loggingService.log.mock.calls[0][0] as any).message;
    expect(msg).toContain('requestId=abc-123');
    expect(msg).toContain('path=/v1/conf');
    expect(msg).toContain('ms=5');
  });

  it('loggea ERROR', async () => {
    const nowSpy = jest.spyOn(Date, 'now');
    nowSpy.mockImplementationOnce(() => 2000); 
    nowSpy.mockImplementation(() => 2010);     

    const req = {
      method: 'POST',
      originalUrl: '/v1/conf',
      headers: { 'x-request-id': 'abc-123' },
    };
    const ctx = createHttpContext(req);
    const next: CallHandler = { handle: () => throwError(() => new Error('boom')) };

    await expect(lastValueFrom(interceptor.intercept(ctx as any, next))).rejects.toThrow('boom');

    expect(loggingService.log).toHaveBeenCalledTimes(1);
    expect(loggingService.log).toHaveBeenCalledWith(
      expect.objectContaining({
        httpMethod: 'POST',
        level: 'ERROR',
        status_response: 500,
        message: expect.stringContaining('FAIL testHandler'),
      })
    );
    const msg = (loggingService.log.mock.calls[0][0] as any).message;
    expect(msg).toContain('requestId=abc-123');
    expect(msg).toContain('path=/v1/conf');
    expect(msg).toContain('err=boom');
    expect(msg).toContain('ms=10');
  });
});
