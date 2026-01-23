require("dotenv").config();
const express = require("express");
const jwt = require("jsonwebtoken");
const { z } = require("zod");

const app = express();
app.use(express.json());

const { PORT, SECRET_KEY } = process.env;

// Validación registro
const registroSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6)
});

// POST /registro
app.post("/registro", (req, res) => {
  const result = registroSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json({ error: result.error.errors });
  res.json({ message: "Usuario registrado", data: result.data });
});

// POST /login
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (email === "admin@example.com" && password === "123456") {
    const token = jwt.sign({ email, rol: "admin" }, SECRET_KEY, { expiresIn: "1h" });
    res.json({ token });
  } else {
    const token = jwt.sign({ email, rol: "user" }, SECRET_KEY, { expiresIn: "1h" });
    res.json({ token });
  }
});

// Middleware verificar token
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

// GET /perfil
app.get("/perfil", verificarToken, (req, res) => {
  res.json({ message: "Perfil de usuario", user: req.user });
});

// GET /admin
app.get("/admin", verificarToken, (req, res) => {
  if (req.user.rol !== "admin") return res.status(403).