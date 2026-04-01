import { Test, TestingModule } from '@nestjs/testing';
import { EncryptService } from './encrypt.service';
import { ConfigService } from '@nestjs/config';

describe('EncryptService', () => {
  let service: EncryptService;
  let configService: { get: jest.Mock };

  const validKeyBase64 = Buffer.alloc(32, 1).toString('base64');

  beforeEach(async () => {
    configService = { get: jest.fn().mockReturnValue(validKeyBase64) };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EncryptService,
        { provide: ConfigService, useValue: configService },
      ],
    }).compile();

    service = module.get<EncryptService>(EncryptService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('encrypts and decrypts symmetrically', () => {
    const data = 'Hola 🌎 — prueba 123';
    const payload = service.encrypt(data);
    const result = service.decrypt(payload);
    expect(result).toBe(data);
  });

  it('produces payload with expected format', () => {
    const payload = service.encrypt('abc');
    const parts = payload.split(':');
    expect(parts.length).toBe(4);
    expect(parts[0]).toBe('v1');
    expect(parts[1]).toMatch(/^[0-9a-f]+$/);
    expect(parts[2]).toMatch(/^[0-9a-f]+$/);
    expect(parts[3]).toMatch(/^[0-9a-f]+$/);
    expect(parts[1].length).toBe(24); // 12-byte IV -> 24 hex chars
    expect(parts[2].length).toBe(32); // 16-byte tag -> 32 hex chars
  });

  it('fails to decrypt invalid payload format', () => {
    expect(() => service.decrypt('invalid')).toThrow('Invalid encrypted payload format');
    expect(() => service.decrypt('v1:only:two')).toThrow('Invalid encrypted payload format');
  });

  it('fails to decrypt when ciphertext is tampered', () => {
    const payload = service.encrypt('secret');
    const [v, iv, tag, cipher] = payload.split(':');
    const mutatedCipher = cipher.slice(0, -1) + (cipher.endsWith('a') ? 'b' : 'a');
    expect(() => service.decrypt([v, iv, tag, mutatedCipher].join(':'))).toThrow();
  });

  it('fails to decrypt when tag is tampered', () => {
    const payload = service.encrypt('secret');
    const [v, iv, tag, cipher] = payload.split(':');
    const mutatedTag = tag.slice(0, -1) + (tag.endsWith('a') ? 'b' : 'a');
    expect(() => service.decrypt([v, iv, mutatedTag, cipher].join(':'))).toThrow();
  });

  it('throws if ENCRYPTION_KEY is not configured', () => {
    configService.get.mockReturnValue(undefined);
    expect(() => service.encrypt('data')).toThrow('ENCRYPTION_KEY is not configured');
    expect(() => service.decrypt('v1:00:00:00')).toThrow('ENCRYPTION_KEY is not configured');
  });

  it('throws if ENCRYPTION_KEY is wrong size', () => {
    const shortKey = Buffer.alloc(16, 1).toString('base64');
    configService.get.mockReturnValue(shortKey);
    expect(() => service.encrypt('data')).toThrow('Key must be 32 bytes, got 16');
  });
});
