import express, { Request, Response, NextFunction } from "express";
import authRouter from "./modules/auth/auth.controller.js";
import { dbConnection } from "./config/db.connection.js";

const app = express()

app.use(express.json())

dbConnection();

app.use("/auth", authRouter)


app.get('/', (req: Request, res: Response) => {
    res.send("Hello From TypeScript");
})

app.use((error: any, req: Request, res: Response, next: NextFunction) => {
    return res.status(error.statusCode || 500).json({
        success: false,
        message: error.message
    });
});


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`)
});


