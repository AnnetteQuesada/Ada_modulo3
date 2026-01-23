const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());

const SECRET_KEY = "claveultrasecreta";

function verificarToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Token requerido" });

  try {
    req.user = jwt.verify(token, SECRET_KEY);
    next();
  } catch {
    res.status(401).json({ error: "Token inválido" });
  }
}

app.get("/perfil", verificarToken, (req, res) => {
  res.json({ message: "Acceso al perfil", user: req.user });
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));