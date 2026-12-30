import cors from "cors";
import express from "express";
import { FRONTEND_URL } from "./config.js";
import complimentsRouter from "./routes/compliments.js";

const app = express();

app.use(cors({ origin: FRONTEND_URL })); // alleen onze frontend toelaten
app.use(express.json()); // JSON uit de request lezen

app.use("/compliments", complimentsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Deze route bestaat niet." });
});

// Vangt alle fouten op. Express herkent dit aan de vier parameters.
app.use((err, req, res, next) => {
  // Fouten in de request zelf, zoals ongeldige JSON
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ error: "Ongeldige aanvraag." });
  }
  console.error(err);
  res.status(500).json({ error: "Er ging iets mis op de server." });
});

export default app;
