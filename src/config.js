import dotenv from "dotenv";

// Lees de waarden uit het .env-bestand
dotenv.config({ quiet: true });

export const MONGODB_URI = process.env.MONGODB_URI;
export const PORT = process.env.PORT || 3000;
export const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
