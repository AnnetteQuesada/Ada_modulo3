import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

let productos = [
  { id: 1, name: "Notebook" },
  { id: 2, name: "Mouse" }
];

// GET /products
app.get("/products", (req: Request, res: Response) => {
  res.json(productos);
});

// POST /products
app.post("/products", (req: Request, res: Response) => {
  const { id, name } = req.body;
  if (!id || !name) {
    return res.status(400).json({ error: "Faltan datos: id y name son obligatorios" });
  }
  productos.push({ id, name });
  res.status(201).json(productos);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));