import crypto from "node:crypto";
import mongoose from "mongoose";

const complimentSchema = new mongoose.Schema(
  {
    id: { type: String, default: () => crypto.randomUUID(), unique: true },
    // unique: de database weigert een flowerId die al bestaat
    flowerId: { type: String, required: true, trim: true, unique: true },
    naam: { type: String, trim: true },
    compliment: { type: String, trim: true },
    createdAt: { type: Date, default: Date.now },
  },
  {
    collection: "compliments",
    id: false, // we gebruiken ons eigen id-veld, niet dat van Mongoose
    versionKey: false,
  }
);

export default mongoose.model("Compliment", complimentSchema);
