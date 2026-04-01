import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'apiLogs' })
export class Logs {
    @PrimaryGeneratedColumn()
    logId: number;

    @Column()
    level: string;

    @Column()
    operation: string;

    @Column()
    message: string;

    @Column()
    httpMethod: string;

    @Column()
    targetUrl: string;

    @Column()
    requestHeaders: string;

    @Column()
    requestBody: string;

    @Column()
    responseStatus: string;

    @Column()
    responseHeaders: string;

    @Column()
    responseBody: string;

    @Column()
    responseTime: string;

    @Column()
    responseMessage: string;

    @Column()
    environment: string;

    @Column()
    executionMode: string;

    @Column()
    userId: string;

    @Column()
    additionalData: string;
    
    @Column({ type: 'datetime', default: () => 'GETDATE()' })
    createdAt: Date;

    @Column()
    apiName: string;
}
