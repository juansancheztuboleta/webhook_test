import { Injectable } from '@nestjs/common';
import { SoapClientFactory } from '../shared/soap-factory.service';
import { ExceptionsService } from '../exceptions/exceptions.service';
import { exampleInput } from './types/example.types';

@Injectable()
export class ExampleService {
    constructor(
        private readonly soapClientFactory: SoapClientFactory,
        private readonly exceptionsService: ExceptionsService,
    ) { }

    private readonly pollIntervalMs = 2000;
    private readonly maxAttempts = 30;
    private sleep(ms: number) {
        return new Promise<void>((resolve) => setTimeout(resolve, ms));
    }

        async getExample(request: exampleInput): Promise<any> {
        let currentRequestId = request.requestId;
        let attempts = 0;
        let structure = request?.structure || 'json';

        try {
            while (attempts <= this.maxAttempts) {
                const args = {
                    requestId: currentRequestId,
                };

                try {
                    const client = await this.soapClientFactory.create('example');
                    const [result, rawResult] = await client.getExampleAsync(args);
                    const status = result?.ExampleResult?.statusCode;

                    if (status === 'in_progress') {
                        currentRequestId = result?.ExampleResult?.requestId ?? currentRequestId;
                        attempts++;
                        await this.sleep(this.pollIntervalMs);
                        continue;
                    }

                    if (result.CatalogResult?.statusCode.includes('error')) {
                        throw new Error('SOAP_EXCEPTION', {
                            cause: {
                                code: 'SOAP_EXCEPTION',
                                details: result.CatalogResult?.statusDetail,
                            },
                        });
                    }

                    return structure === 'xml' ? rawResult : result; 
                } catch (error) {
                    if (error?.cause?.code) throw error;
                    this.exceptionsService.throw('SOAP_ERROR', { error: error.message });
                }
            }
            this.exceptionsService.throw('REQUEST_TIMEOUT', { timeout: this.pollIntervalMs * this.maxAttempts });

        } catch (error) {
            this.exceptionsService.logAndThrow(error.cause?.code || 'INTERNAL_ERROR', error?.cause?.details, 'POST', '/availability/performance');
        }
    }
}
