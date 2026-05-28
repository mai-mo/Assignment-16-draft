
import { Response } from "express";

export const ConflictException = (data: {message: string}) => {
    const error: any = new Error(data.message)
    error.statusCode = 409;
    return error
}


export const NotFoundException = (data: {message: string} ) => {
    const error: any = new Error(data.message);
    error.statusCode = 404;
    return error; 
}

export const successResponse = (
    res: Response,
    data:{
        message: string;
        statusCode?: number;
        results?: any;
    }
)=>{
    
    return res.status(data.statusCode || 200).json({
        success: true,
        message: data.message,
        results: data.results
    });

}