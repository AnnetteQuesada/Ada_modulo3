require("dotenv").config();
const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());

const { PORT, SECRET_KEY } = process.env;

app.post("/login", (req, res) => {
  const { usuario, clave } = req.body;
  if (usuario === "admin" && clave === "1234") {
    const token = jwt.sign({ usuario }, SECRET_KEY, { expiresIn: "1h" });
    res.json({ token });
  } else {
    res.status(401).json({ error: "Credenciales inválidas" });
  }
});

app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));