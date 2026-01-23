const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());

const SECRET_KEY = "claveultrasecreta";

app.post("/login", (req, res) => {
  const { usuario, clave } = req.body;
  if (usuario === "admin" && clave === "1234") {
    const token = jwt.sign({ usuario }, SECRET_KEY, { expiresIn: "1h" });
    res.json({ token });
  } else {
    res.status(401).json({ error: "Credenciales inválidas" });
  }
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));