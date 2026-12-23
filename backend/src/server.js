import app from "./app.js";

const PORT = Number(process.env.PORT || 3000);
const APP_NAME = "Prime Hairs API";

app.listen(PORT, (error) => {
  if (error) {
    console.error("Failed to start the server:", error);
    return;
  }

  console.log(`${APP_NAME} running at http://localhost:${PORT}`);
});
