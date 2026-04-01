import { Module } from '@nestjs/common';
import { ApiSettingsService } from './api-settings.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApiSettings } from './entities/api-settings.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ApiSettings])],
  providers: [ApiSettingsService],
  exports: [ApiSettingsService],
})
export class ApiSettingsModule {}
