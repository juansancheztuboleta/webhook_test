import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createCipheriv, randomBytes, createDecipheriv } from 'crypto';

@Injectable()
export class EncryptService {
    constructor(
        private readonly configService: ConfigService
    ) { }

    private getKey(): Buffer {
        const key = this.configService.get<string>('ENCRYPTION_KEY');
        if (!key) {
            throw new Error('ENCRYPTION_KEY is not configured');
        }

        const keyBuffer = Buffer.from(key, 'base64');
        if (keyBuffer.length !== 32) {
            throw new Error(`Key must be 32 bytes, got ${keyBuffer.length}`);
        }

        return keyBuffer;
    }

    encrypt(data: string): string {
        try {
            const key = this.getKey();
            const iv = randomBytes(12);

            const cipher = createCipheriv('aes-256-gcm', key, iv);

            const ciphertext = Buffer.concat([
                cipher.update(data, 'utf8'),
                cipher.final(),
            ]);

            const tag = cipher.getAuthTag();

            return `v1:${iv.toString('hex')}:${tag.toString('hex')}:${ciphertext.toString('hex')}`;
        } catch (error) {
            throw new Error(`Encryption failed: ${error.message}`);
        }
    }

    decrypt(payload: string): string {
        try {
            const [v, ivHex, tagHex, cipherHex] = payload.split(':');
            if (v !== 'v1' || !ivHex || !tagHex || !cipherHex) {
                throw new Error('Invalid encrypted payload format');
            }

            const key = this.getKey();
            const iv = Buffer.from(ivHex, 'hex');
            const tag = Buffer.from(tagHex, 'hex');
            const ciphertext = Buffer.from(cipherHex, 'hex');

            const decipher = createDecipheriv('aes-256-gcm', key, iv);
            decipher.setAuthTag(tag);

            const decrypted = Buffer.concat([
                decipher.update(ciphertext),
                decipher.final(),
            ]);

            return decrypted.toString('utf8');
        } catch (error) {
            throw new Error(`Decryption failed: ${error.message}`);
        }
    }
}
