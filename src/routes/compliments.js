import { Router } from "express";
import Compliment from "../models/Compliment.js";

const router = Router();

// Nieuw compliment opslaan
router.post("/", async (req, res) => {
  const { flowerId, naam, compliment } = req.body ?? {};

  if (typeof flowerId !== "string" || flowerId.trim() === "") {
    return res.status(400).json({ error: "flowerId is verplicht en mag niet leeg zijn." });
  }

  try {
    const saved = await Compliment.create({ flowerId, naam, compliment });
    res.status(201).json({ id: saved.id });
  } catch (err) {
    // 11000 = MongoDB-code voor "deze unieke waarde bestaat al"
    if (err.code === 11000 && err.keyPattern?.flowerId) {
      return res.status(409).json({ error: "Deze bloem is al gebruikt." });
    }
    // De controles in het model zijn niet gelukt: toon alleen de eerste melding
    if (err.name === "ValidationError") {
      const firstError = Object.values(err.errors)[0];
      // CastError = verkeerd type, bijvoorbeeld een object in plaats van tekst
      if (firstError.name === "CastError") {
        return res.status(400).json({ error: "Ongeldige aanvraag." });
      }
      return res.status(400).json({ error: firstError.message });
    }
    throw err;
  }
});

// Alleen de flowerId's teruggeven, dus geen id, naam of compliment
router.get("/", async (req, res) => {
  const compliments = await Compliment.find().select("flowerId -_id").lean();
  res.json(compliments.map((item) => item.flowerId));
});

// Eén compliment ophalen met zijn id
router.get("/:id", async (req, res) => {
  const found = await Compliment.findOne({ id: req.params.id }).select("-_id").lean();
  if (!found) {
    return res.status(404).json({ error: "Compliment niet gevonden." });
  }
  res.json(found);
});

export default router;
