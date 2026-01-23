let usuarios = [
  { id: 1, name: "Ana", email: "ana@example.com" },
  { id: 2, name: "Carlos", email: "carlos@example.com" }
];

// GET /api/users
app.get("/api/users", (req, res) => {
  res.json(usuarios);
});

// POST /api/users
app.post("/api/users", (req, res) => {
  const { id, name, email } = req.body;
  if (!id || !name || !email) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }
  const nuevoUsuario = { id, name, email };
  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

// PUT /api/users/:id
app.put("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email } = req.body;
  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });
  if (!name || !email) return res.status(400).json({ error: "Datos incompletos" });

  usuario.name = name;
  usuario.email = email;
  res.json(usuario);
});

// DELETE /api/users/:id
app.delete("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = usuarios.findIndex(u => u.id === id);

  if (index === -1) return res.status(404).json({ error: "Usuario no encontrado" });

  usuarios.splice(index, 1);
  res.json({ message: `Usuario con id ${id} eliminado` });
});