import mongoose from "mongoose";
import app from "./app.js";
import { MONGODB_URI, PORT } from "./config.js";
import Compliment from "./models/Compliment.js";

if (!MONGODB_URI) {
  console.error("MONGODB_URI ontbreekt. Kopieer .env.example naar .env en vul het in.");
  process.exit(1);
}

try {
  await mongoose.connect(MONGODB_URI);
  // Wacht tot de unieke indexen klaar zijn, zodat dubbele flowerId's nooit lukken
  await Compliment.init();
  console.log("Verbonden met MongoDB");
} catch (err) {
  console.error("Starten met MongoDB mislukt:", err.message);
  process.exit(1);
}

app.listen(PORT, (err) => {
  if (err) {
    console.error("Server starten mislukt:", err.message);
    process.exit(1);
  }
  console.log(`Server draait op http://localhost:${PORT}`);
});
