import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

let usuarios = [
  { id: 1, name: "Emma" },
  { id: 2, name: "Carlos" }
];

// PATCH /users/:id
app.patch("/users/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const { name } = req.body;
  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });
  usuario.name = name || usuario.name;
  res.json(usuario);
});

// DELETE /users/:id
app.delete("/users/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const index = usuarios.findIndex(u => u.id === id);

  if (index === -1) return res.status(404).json({ error: "Usuario no encontrado" });
  usuarios.splice(index, 1);
  res.json({ message: `Usuario con id ${id} eliminado` });
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));