const express = require("express");
const app = express();
const PORT = 3000;

// GET /greet/:name
app.get("/greet/:name", (req, res) => {
  const { name } = req.params;
  res.json({ message: `Hola, ${name}!` });
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));