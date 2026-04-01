import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModuleAsyncOptions } from "@nestjs/typeorm";

export const  PersistenceConfig: TypeOrmModuleAsyncOptions = {
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => {
        const host = configService.get<string>('DB_HOST', 'localhost');
        const port = parseInt(configService.get<string>('DB_PORT', '1433'), 10);
        const username = configService.get<string>('DB_USERNAME', 'user');
        const password = configService.get<string>('DB_PASSWORD', 'password');
        const database = configService.get<string>('DB_NAME', 'mydatabase');

        return {
            type: 'mssql',
            host,
            port,
            username,
            password,
            database,
            autoLoadEntities: true,
            synchronize: false,
            options: {
                encrypt: true,
                trustServerCertificate: false,
                enableArithAbort: true,
            },
            extra:{
                pool: {
                    max: 5,
                    min: 0,
                    idleTimeoutMillis: 30000
                }
            }
        };
    }
}