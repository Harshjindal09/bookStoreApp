import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import bookRoute from "./route/book.route.js";
import userRoute from "./route/user.route.js";
import Book from "./model/book.model.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4001;
const URI = process.env.MongoDBURI || "mongodb://localhost:27017/bookStore";

// connect to mongoDB and seed data if needed
async function connectDB() {
    try {
        await mongoose.connect(URI, {
            serverSelectionTimeoutMS: 2000,
        });
        console.log("Connected to MongoDB at " + URI);
    } catch (error) {
        console.log("Could not connect to external MongoDB (" + error.message + "). Starting in-memory MongoDB...");
        try {
            const { MongoMemoryServer } = await import("mongodb-memory-server");
            const mongod = await MongoMemoryServer.create({
                instance: { dbName: "bookStore" }
            });
            const memoryUri = mongod.getUri();
            await mongoose.connect(memoryUri);
            console.log("Connected to in-memory MongoDB at " + memoryUri);
        } catch (memError) {
            console.error("Failed to start in-memory MongoDB:", memError);
            process.exit(1);
        }
    }

    // Seed books if collection is empty
    try {
        const bookCount = await Book.countDocuments();
        if (bookCount === 0) {
            const booksFilePath = path.join(__dirname, "books.json");
            if (fs.existsSync(booksFilePath)) {
                const booksData = JSON.parse(fs.readFileSync(booksFilePath, "utf-8"));
                await Book.insertMany(booksData);
                console.log(`Seeded ${booksData.length} books into the database.`);
            }
        }
    } catch (seedError) {
        console.error("Error seeding book data:", seedError.message);
    }
}

// Health check endpoint
app.get("/", (req, res) => {
    res.json({ status: "ok", message: "BookStore API is running" });
});

// defining routes
app.use("/book", bookRoute);
app.use("/user", userRoute);

await connectDB();

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});
