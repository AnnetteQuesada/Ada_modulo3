const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// GET /hello
app.get("/hello", (req, res) => {
  res.json({ message: "Hola, mundo!" });
});

// POST /hello
app.post("/hello", (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Falta el campo name" });
  }
  res.json({ message: `Hola, ${name}!` });
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));