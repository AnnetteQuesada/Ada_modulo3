import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

let usuarios = [
  { id: 1, name: "Juan", email: "juan@example.com" },
  { id: 2, name: "Carlos", email: "carlos@example.com" }
];

app.put("/users/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const { name, email } = req.body;

  const usuario = usuarios.find(u => u.id === id);
  if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });
  if (!name || !email) return res.status(400).json({ error: "Datos incompletos" });

  usuario.name = name;
  usuario.email = email;
  res.json(usuario);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));