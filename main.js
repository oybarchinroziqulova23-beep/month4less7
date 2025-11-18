import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./src/config/db.js";
import bookRoutes from "./src/router/book.routes.js";

dotenv.config();

const app = express();
app.use(express.json());

connectDB();

app.use("/api/books", bookRoutes);

app.listen(process.env.PORT, () =>
    console.log(`Server ishga tushdi: ${process.env.PORT}`)
);
