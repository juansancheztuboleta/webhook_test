import { JwtService } from "@nestjs/jwt";
import { ApiSettingsService } from "../api-settings/api-settings.service";
import { Inject } from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import { EncryptService } from "../encrypt/encrypt.service";
import { HttpService } from "@nestjs/axios";
import { AxiosInstance } from "axios";

export class RestClientFactory {
    constructor(
        @Inject(REQUEST) private readonly req: any,
        private readonly jwtService: JwtService,
        private readonly apiSettings: ApiSettingsService,
        private readonly encryptService: EncryptService,
        private readonly httpService: HttpService
    ) { }

    private createToken(channelType: 'commercial' | 'operative' = 'commercial') {
        const institution = this.req.user?.institution;
        const operator = channelType === 'commercial' ? this.req.user?.commercial?.soapUsername : this.req.user?.operative?.soapUsername;
        const secret = channelType === 'commercial' ? this.req.user?.commercial?.soapPassword : this.req.user?.operative?.soapPassword;
        try {
            const now = Math.floor(Date.now() / 1000);
            return this.jwtService.sign(
                {
                    sub: institution,
                    aud: operator,
                    iat: now,
                },
                {
                    algorithm: 'HS256',
                    secret,
                    header: { alg: 'HS256', typ: 'JWT' },
                    expiresIn: '1h',
                },
            );
        } catch (error) {
            throw new Error('Failed to create JWT token for REST client');
        }
        
    }

    async create(restUriKey: string,channelType: 'commercial' | 'operative' = 'commercial'): Promise<AxiosInstance> {
        try{
            const token = this.createToken(channelType);

            const channelRestUri = await this.apiSettings.findRestUri(restUriKey);
            if (!channelRestUri) {
                throw new Error('Channel REST URI setting not found');
            }

            const decodedValue = this.encryptService.decrypt(channelRestUri?.value);
            const client = this.httpService.axiosRef.create({
                baseURL: decodedValue,
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            return client;
        } catch (error) {
            throw new Error('Failed to create REST client');
        }
    }
}