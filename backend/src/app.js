import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    name: "Prime Hairs API",
    version: "0.1.0",
    status: "online",
    message: "API is running successfully.",
  });
});

app.post("/test", (req, res) => {
  res.status(200).json({
    received: req.body,
  });
});

export default app;
