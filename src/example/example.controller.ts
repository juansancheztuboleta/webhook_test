import { Controller, Get, Post, Query, UseGuards, UseInterceptors, Version } from '@nestjs/common';
import { ExampleService } from './example.service';
import { exampleDTO } from './dto/example.dto';
import { exampleInput } from './types/example.types';
import { JwtAuthGuard } from '../auth/auth.guard';
import { RequestInterceptor } from '../shared/app.interceptor';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@UseGuards(JwtAuthGuard)
@UseInterceptors(RequestInterceptor)
@ApiTags('Example')
@ApiBearerAuth() 
@Controller('example')
export class ExampleController {
    constructor(
        private readonly exampleService: ExampleService,
    ) {}    

    @Version('1')
    @Get()
    getExample(@Query() params: exampleDTO): any {
        const input: exampleInput = {
            requestId: params.requestId,
            structure: params.structure,
        };
        return this.exampleService.getExample(input);
    }
    
    @Post()
    async postExample(@Query() params: exampleDTO): Promise<any> {
        const input: exampleInput = {
            requestId: params.requestId,
            structure: params.structure,
        };
        return await this.exampleService.getExample(input);
    }

}
