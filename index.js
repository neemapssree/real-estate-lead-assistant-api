import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import route from "./routes/leadRoute.js";

dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGOURL = process.env.MONGO_URL;

mongoose
    .connect(MONGOURL)
    .then(() => {
        console.log("Connected to MongoDB");
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        })
    }) 
    .catch((err) =>  console.error("Error connecting to MongoDB", err));

app.use("/api/leads", route);