// Middleware de validación
function validateUser(req, res, next) {
  const { name, email } = req.body;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !emailRegex.test(email)) {
    return res.status(400).json({ error: "Datos inválidos: nombre vacío o email incorrecto" });
  }
  next();
}

// Aplicar validación en POST y PUT
app.post("/api/users", validateUser, (req, res) => {
  const { id, name, email } = req.body;
  const nuevoUsuario = { id, name, email };
  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

app.put("/api/users/:id", validateUser, (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

  usuario.name = req.body.name;
  usuario.email = req.body.email;
  res.json(usuario);
});