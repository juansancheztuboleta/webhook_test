import { Module } from '@nestjs/common';
import { LoggingService } from './logging.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Logs } from './entity/logging.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Logs])],
  providers: [LoggingService],
  exports: [LoggingService],
})
export class LoggingModule {}
