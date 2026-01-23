const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());

const SECRET_KEY = "claveultrasecreta";

function verificarAdmin(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Token requerido" });

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    if (decoded.rol !== "admin") return res.status(403).json({ error: "Acceso denegado" });
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Token inválido" });
  }
}

app.get("/admin", verificarAdmin, (req, res) => {
  res.json({ message: "Acceso concedido a admin", user: req.user });
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));