export const ConflictException = (data) => {
    const error = new Error(data.message);
    error.statusCode = 409;
    return error;
};
export const NotFoundException = (data) => {
    const error = new Error(data.message);
    error.statusCode = 404;
    return error;
};
export const successResponse = (res, data) => {
    return res.status(data.statusCode || 200).json({
        success: true,
        message: data.message,
        results: data.results
    });
};
//# sourceMappingURL=index.js.map