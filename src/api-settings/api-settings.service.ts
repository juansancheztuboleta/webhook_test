import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ApiSettings } from './entities/api-settings.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ApiSettingsService {
    constructor(
        @InjectRepository(ApiSettings)
        private readonly apiSettingsRepository: Repository<ApiSettings>,
    ) { }

    async findCatalogUser(key: string): Promise<ApiSettings | null> {
        return this.apiSettingsRepository.findOne({ where: { name: `user-${key}` } });
    }

    async findCatalogPassword(key: string): Promise<ApiSettings | null> {
        return this.apiSettingsRepository.findOne({ where: { name: `password-${key}` } });
    }

    async findSoapUri(key: string): Promise<ApiSettings | null> {
        return this.apiSettingsRepository.findOne({ where: { name: `soapUri-${key}` } });
    }

    async httpTimeout<T>(defaultValue: T): Promise<T> {
        const setting = await this.apiSettingsRepository.findOne({ where: { name: `httpTimeout` } });
        return setting ? (setting.value as unknown as T) : defaultValue;
    }

    async httpMaxRedirects<T>(defaultValue: T): Promise<T> {
        const setting = await this.apiSettingsRepository.findOne({ where: { name: `httpMaxRedirects` } });
        return setting ? (setting.value as unknown as T) : defaultValue;
    }

    async httpAuthUrl(): Promise<string> {
        const setting = await this.apiSettingsRepository.findOne({ where: { name: `authUrl` } });
        return setting ? (setting.value as unknown as string) : 'http://localhost:3000';
    }
}
