import express from "express";
import authRouter from "./modules/auth/auth.controller.js";
import { dbConnection } from "./config/db.connection.js";
const app = express();
app.use(express.json());
dbConnection();
app.use("/auth", authRouter);
app.get('/', (req, res) => {
    res.send("Hello From TypeScript");
});
app.use((error, req, res, next) => {
    return res.status(error.statusCode || 500).json({
        success: false,
        message: error.message
    });
});
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});
//# sourceMappingURL=index.js.map