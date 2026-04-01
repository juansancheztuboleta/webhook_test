import { CanActivate, ExecutionContext, HttpException, Injectable, UnauthorizedException, } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ApiSettingsService } from '../api-settings/api-settings.service';
import { EncryptService } from '../encrypt/encrypt.service';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(
        private readonly jwtService: JwtService,
        private readonly apiSettingsService: ApiSettingsService,
        private readonly encryptService: EncryptService,
        private readonly httpService: HttpService
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest<Request>();
        const authHeader = request.headers['authorization'];

        if (!authHeader) {
            throw new HttpException('Authorization header missing', 401);
        }

        const [prefix, token] = authHeader.trim().split(/\s+/);

        if (prefix !== 'Bearer' || !token) {
            throw new HttpException('Invalid authorization format', 401);
        }

        let resp;
        try {
            const baseURL = await this.apiSettingsService.httpAuthUrl();
            const origin = await this.encryptService.encrypt('apiExample');

            resp = await firstValueFrom(
                this.httpService.get(`${baseURL}/api/auth/validate`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'x-origin': origin,
                    },
                })
            );
        } catch (err: any) {
            const status = err?.response?.status ?? 401;
            const message = err?.response?.data?.message ?? 'Token verification failed';
            throw new HttpException(message, status);
        }

        const isValid = resp.status === 200 && (resp.data?.valid ?? true);
        if (!isValid) {
            throw new HttpException('Token verification failed', 401);
        }

        try {
            const payload = await this.jwtService.decode(token);
            const catalogUser = await this.apiSettingsService.findCatalogUser(payload.role);
            const catalogPassword = await this.apiSettingsService.findCatalogPassword(payload.role);

            if (!catalogUser || !catalogPassword) {
                throw new UnauthorizedException('Catalog credentials not found.');
            }

            const decryptedUser = this.encryptService.decrypt(catalogUser?.value);
            const decryptedPassword = this.encryptService.decrypt(catalogPassword?.value);

            (request as any).user = {
                ...payload,
                soapUsername: decryptedUser,
                soapPassword: decryptedPassword
            };

            return true;
        } catch (error) {
            throw new UnauthorizedException('Token is invalid or has expired.');
        }

    }
}
