import { Controller, Get } from '@nestjs/common';
import { HealthResponse } from './types/health.types';

@Controller('health')
export class HealthController {

  @Get()
  getHealth(): HealthResponse {
    return {
      success: true,
      message: 'Server is running'
    }
  }
}
