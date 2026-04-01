import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsIn, IsInt, IsOptional, IsString } from "class-validator";

export class exampleDTO {
    @Transform(({ value}) => value !== undefined ? Number(value) : value)
    @IsInt()
    @ApiProperty({
        description: "ID de la solicitud",
        example: 123,
    })
    requestId: number;

    @IsOptional()
    @IsString()
    @IsIn(['xml', 'json'])
    @ApiPropertyOptional({
        description: "Estructura de respuesta",
        enum: ['xml', 'json'],
        example: 'json',
    })
    structure?: string;
}