import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersistenceConfig } from './config/persistence.main.config';

@Module({
    imports: [TypeOrmModule.forRootAsync(PersistenceConfig)],
    exports: [TypeOrmModule],
})
export class PersistenceModule {}
