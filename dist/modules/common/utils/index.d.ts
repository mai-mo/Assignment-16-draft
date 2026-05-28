import { Response } from "express";
export declare const ConflictException: (data: {
    message: string;
}) => any;
export declare const NotFoundException: (data: {
    message: string;
}) => any;
export declare const successResponse: (res: Response, data: {
    message: string;
    statusCode?: number;
    results?: any;
}) => Response<any, Record<string, any>>;
//# sourceMappingURL=index.d.ts.map