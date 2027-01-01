import crypto from "node:crypto";
import mongoose from "mongoose";

const complimentSchema = new mongoose.Schema(
  {
    id: { type: String, default: () => crypto.randomUUID(), unique: true },
    // unique: de database weigert een flowerId die al bestaat
    flowerId: { type: String, required: true, trim: true, unique: true },
    // trim haalt eerst de spaties weg, dus enkel spaties telt ook als leeg
    naam: {
      type: String,
      trim: true,
      required: [true, "Vul een naam in."],
      maxlength: [40, "De naam mag maximaal 40 tekens lang zijn."],
    },
    compliment: {
      type: String,
      trim: true,
      required: [true, "Vul een compliment in."],
      maxlength: [120, "Het compliment mag maximaal 120 tekens lang zijn."],
    },
    createdAt: { type: Date, default: Date.now },
  },
  {
    collection: "compliments",
    id: false, // we gebruiken ons eigen id-veld, niet dat van Mongoose
    versionKey: false,
  }
);

export default mongoose.model("Compliment", complimentSchema);
