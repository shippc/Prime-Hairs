import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.status(200).json({
    name: "Prime Hairs API",
    version: "0.1.0",
    status: "online",
    message: "API is running successfully.",
  });
});

export default app;
