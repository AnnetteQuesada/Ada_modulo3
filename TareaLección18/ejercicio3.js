const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// POST /register
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Todos los campos son obligatorios." });
  }

  res.json({ message: "Usuario registrado con éxito!" });
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));