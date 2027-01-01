# lichtpuntje-backend

De backend van Lichtpuntje. Hij bewaart complimenten in MongoDB. Elk compliment hoort bij één bloem.

Gemaakt met Node.js, Express en Mongoose.

## Starten

Je hebt Node.js 20.19 of nieuwer nodig, en een MongoDB-database (op je eigen computer of via MongoDB Atlas).

1. Installeer de packages:

   ```bash
   npm install
   ```

2. Maak je eigen `.env` door het voorbeeld te kopiëren, en vul je gegevens in:

   ```bash
   cp .env.example .env
   ```

3. Start de server:

   ```bash
   npm run dev
   ```

De server draait nu op http://localhost:3000.

| Commando | Wat het doet |
| --- | --- |
| `npm run dev` | Start de server en herstart bij elke wijziging in de code |
| `npm start` | Start de server gewoon, bijvoorbeeld online |

## Instellingen in `.env`

| Naam | Uitleg | Standaard |
| --- | --- | --- |
| `MONGODB_URI` | Adres van de database | geen, verplicht |
| `PORT` | Poort van de server | `3000` |
| `FRONTEND_URL` | De enige website die via CORS toegang krijgt, zonder `/` op het einde | `http://localhost:5173` |

Zet `.env` nooit op GitHub. Het bestand staat daarom in `.gitignore`.

## Routes

### POST /compliments

Slaat een compliment op.

```bash
curl -X POST http://localhost:3000/compliments \
  -H "Content-Type: application/json" \
  -d '{"flowerId":"bloem-1","naam":"Sam","compliment":"Je maakt iedereen blij!"}'
```

Antwoord (status 201):

```json
{ "id": "3f0c8a52-6c0e-4c55-9a43-0f3f5f1f7a11" }
```

- `flowerId` is verplichte tekst en mag niet alleen uit spaties bestaan.
- `naam` is verplicht en mag maximaal 40 tekens lang zijn.
- `compliment` is verplicht en mag maximaal 120 tekens lang zijn.
- Spaties vooraan en achteraan worden eerst weggehaald. Enkel spaties telt dus als leeg.
- Elke `flowerId` kan maar één keer gebruikt worden.

### GET /compliments

Geeft alleen de gebruikte flowerId's terug:

```json
["bloem-1", "bloem-2"]
```

### GET /compliments/:id

Geeft één compliment terug:

```json
{
  "id": "3f0c8a52-6c0e-4c55-9a43-0f3f5f1f7a11",
  "flowerId": "bloem-1",
  "naam": "Sam",
  "compliment": "Je maakt iedereen blij!",
  "createdAt": "2026-01-15T10:00:00.000Z"
}
```

### Foutmeldingen

Een fout ziet er altijd zo uit: `{ "error": "uitleg" }`

| Status | Betekenis |
| --- | --- |
| 400 | `flowerId`, `naam` of `compliment` ontbreekt of is leeg, `naam` of `compliment` is te lang, of de aanvraag is ongeldig |
| 404 | Het compliment of de route bestaat niet |
| 409 | Deze `flowerId` is al gebruikt |
| 500 | Er ging iets mis op de server |

## Mappen

```text
src/
  server.js               verbindt met MongoDB en start de server
  app.js                  Express, CORS en foutafhandeling
  config.js               leest de instellingen uit .env
  models/Compliment.js    beschrijft hoe een compliment eruitziet
  routes/compliments.js   de drie routes
```
