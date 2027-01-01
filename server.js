const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Bot is alive.");
});

app.head("/", (req, res) => {
  res.sendStatus(200);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
