export type ApiThrowError = Record<string, unknown>
export type ApiLogThrowError = Record<string, unknown>


export interface ApiErrorResponse {
    code: string;
    message: string;
    action: string;
    timestamp: string;
    path?: string;
    details?: any;
}
