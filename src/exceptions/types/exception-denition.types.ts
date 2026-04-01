export interface ExceptionDefinition {
    code: string;
    message: string;
    responseStatus: number;
    level: LogLevel;
    operation: string;
}
export type ExceptionMap = Record<string, ExceptionDefinition>;

export type ExceptionParams = Record<string, string | number | boolean>;
