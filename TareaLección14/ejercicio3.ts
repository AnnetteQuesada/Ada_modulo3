import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

let usuarios = [
  { id: 1, name: "Juan", email: "Juan@example.com" },
  { id: 2, name: "Carlos", email: "carlos@example.com" }
];

app.get("/users", (req: Request, res: Response) => {
  const { name } = req.query;
  if (!name) return res.json(usuarios);

  const filtrados = usuarios.filter(u => u.name.toLowerCase().includes((name as string).toLowerCase()));
  res.json(filtrados);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));