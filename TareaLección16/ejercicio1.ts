import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

let usuarios = [
  { id: 1, name: "Emma" },
  { id: 2, name: "Carlos" }
];

// GET /users
app.get("/users", (req: Request, res: Response) => {
  res.json(usuarios);
});

// POST /users
app.post("/users", (req: Request, res: Response) => {
  const { id, name } = req.body;
  if (!id || !name) {
    return res.status(400).json({ error: "Faltan datos: id y name son obligatorios" });
  }
  usuarios.push({ id, name });
  res.status(201).json(usuarios);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));