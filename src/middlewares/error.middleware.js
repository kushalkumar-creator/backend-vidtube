import mongoose from "mongoose";

import { ApiEroor } from "../utils/ApiError.js";


const errorHandler = (err,req,res,next) => {
    let error = err
    
    if(!(error instanceof ApiEroor)) {
        const statusCode = error.statusCode || error instanceof mongoose.Error ? 400 : 500
    
        const message = error.message || "Something went wrong"
        error = new ApiEroor(statusCode, message, error?.errors || [], err.stack)
    }

    const response = {
        ...error,
        message: error.message,
        ...(process.env.NODE_ENV === "development" ? { stack: error.stack }: {})
    }
    return res.status(error.statusCode).json(response)
}

export { errorHandler }