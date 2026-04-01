import { Test, TestingModule } from '@nestjs/testing';
import { ExceptionsService } from './exceptions.service';
import { LoggingService } from '../logging/logging.service';
import { HttpException } from '@nestjs/common';

describe('ExceptionsService', () => {
  let service: ExceptionsService;

  const loggingMock = {
    log: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExceptionsService,
        { provide: LoggingService, useValue: loggingMock },
      ],
    }).compile();

    service = module.get<ExceptionsService>(ExceptionsService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('throw should throw Error with cause details', () => {
    try {
      service.throw('USER_NOT_FOUND', { email: 'a@b.com' });
      fail('should have thrown');
    } catch (e) {
      expect(e).toBeInstanceOf(Error);
      expect((e as any).name).toBe('USER_NOT_FOUND');
      expect((e as any).cause).toEqual({
        code: 'USER_NOT_FOUND',
        details: { email: 'a@b.com' },
      });
    }
  });

  it('logAndThrow should log and throw mapped code', () => {
    try {
      service.logAndThrow('SOAP_ERROR', { op: 'x' }, 'GET', '/soap');
      fail('should have thrown');
    } catch (e) {
      expect(loggingMock.log).toHaveBeenCalledWith(
        expect.objectContaining({
          level: 'ERROR',
          message: 'SOAP_ERROR: SOAP service error',
          httpMethod: 'GET',
          action: 'SOAP_ERROR',
          status_response: 502,
        })
      );
      expect(e).toBeInstanceOf(HttpException);
      const resp = (e as HttpException).getResponse() as any;
      expect(resp).toEqual({
        error: 'SOAP_ERROR',
        message: 'SOAP service error',
        path: '/soap',
        details: { op: 'x' },
      });
      expect((e as HttpException).getStatus()).toBe(502);
    }
  });

  it('logAndThrow with unknown code falls back to INTERNAL_ERROR defaults', () => {
    try {
      service.logAndThrow('UNKNOWN_CODE', { foo: 1 });
      fail('should have thrown');
    } catch (e) {
      expect(loggingMock.log).toHaveBeenCalledWith(
        expect.objectContaining({
          level: 'ERROR',
          message: 'UNKNOWN_CODE: Unexpected error occurred.',
          httpMethod: 'POST',
          action: 'UNKNOWN_CODE',
          status_response: 500,
        })
      );
      const resp = (e as HttpException).getResponse() as any;
      expect(resp).toEqual({
        error: 'UNKNOWN_CODE',
        message: 'Unexpected error occurred.',
        path: undefined,
        details: { foo: 1 },
      });
      expect((e as HttpException).getStatus()).toBe(500);
    }
  });
});
