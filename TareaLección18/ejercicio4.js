const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let usuarios = [
  { id: 1, name: "Emma", email: "emma@example.com" },
  { id: 2, name: "Carlos", email: "carlos@example.com" }
];

// GET /users
app.get("/users", (req, res) => {
  res.json(usuarios);
});

// POST /users
app.post("/users", (req, res) => {
  const { id, name, email } = req.body;

  if (!id || !name || !email) {
    return res.status(400).json({ error: "Todos los campos son obligatorios." });
  }

  const nuevoUsuario = { id, name, email };
  usuarios.push(nuevoUsuario);

  res.json({ message: "Usuario creado", user: nuevoUsuario });
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));