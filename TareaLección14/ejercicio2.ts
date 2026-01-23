import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

let usuarios = [
  { id: 1, name: "Juan", email: "Juan@example.com" },
  { id: 2, name: "Carlos", email: "carlos@example.com" }
];

app.delete("/users/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const index = usuarios.findIndex(u => u.id === id);

  if (index === -1) return res.status(404).json({ error: "Usuario no encontrado" });

  usuarios.splice(index, 1);
  res.json({ message: `Usuario con id ${id} eliminado` });
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));