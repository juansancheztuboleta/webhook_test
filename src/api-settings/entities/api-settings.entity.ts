import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity('ApiSettings')
export class ApiSettings {
    @PrimaryGeneratedColumn()
    settingId: number;

    @Column()
    name: string;

    @Column()
    value: string;

    @Column()
    description: string;

    @Column()
    category: string;

    @Column()
    dataType: string;

    @Column()
    environment: string;

    @Column()
    isEncrypted: boolean;

    @Column()
    isSensitive: boolean;

    @Column()
    status: string;

    @Column()
    isEditable: boolean;

    @Column()
    validationRegex: string;

    @Column()
    defaultValue: string;

    @Column()
    createdAt: Date;

    @Column()
    updatedAt: Date;
    
    @Column()
    createdBy: string;

    @Column()
    updatedBy: string;

    @Column()
    notes: string;
}
