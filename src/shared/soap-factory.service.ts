import { Injectable, Scope, Inject } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import * as soap from 'soap';
import { ApiSettingsService } from '../api-settings/api-settings.service';
import { EncryptService } from '../encrypt/encrypt.service';

@Injectable({ scope: Scope.REQUEST })
export class SoapClientFactory {
    constructor(
        @Inject(REQUEST) private readonly req: any,
        private readonly config: ConfigService,
        private readonly apiSettings: ApiSettingsService,
        private readonly encryptService: EncryptService
    ) { }

    async create(soapUriKey: string): Promise<soap.Client> {
        if (!soapUriKey) {
            throw new Error('SOAP URI key is required');
        }

        const apiSettings = await this.apiSettings.findSoapUri(soapUriKey);
        if (!apiSettings) {
            throw new Error('Catalog SOAP URI setting not found');
        }

        const decodedValue = this.encryptService.decrypt(apiSettings?.value);

        const wsdl = decodedValue ?? this.config.get<string>('CONTACT_SOAP_URI', 'http://default-soap-uri.com/wsdl');
        const username = this.req.user?.soapUsername ?? this.config.get<string>('SOAP_USERNAME', 'defaultUser');
        const password = this.req.user?.soapPassword ?? this.config.get<string>('SOAP_PASSWORD', 'defaultPass');

        const client = await soap.createClientAsync(wsdl);
        client.setSecurity(new soap.BasicAuthSecurity(username, password));
        return client;
    }
}