import express from "express";

const app = express();
app.use(express.json());

// Simple health check (useful for Cloud Run + debugging)
app.get("/health", (req, res) => res.send("ok"));

// WhatsApp Flow endpoint route
app.post("/wa/flows", (req, res) => {
  // TEMP: basic response to prove the Flow can reach your server
  res.json({
    screen: "ADVICE_SCREEN",
    data: { advice: "Endpoint connected. Tell me your dental symptom." }
  });
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Listening on port ${port}`));
