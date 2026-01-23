import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

let productos = [
  { id: 1, name: "Notebook" },
  { id: 2, name: "Mouse" }
];

// PATCH /products/:id
app.patch("/products/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const { name } = req.body;
  const producto = productos.find(p => p.id === id);

  if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
  producto.name = name || producto.name;
  res.json(producto);
});

// DELETE /products/:id
app.delete("/products/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const index = productos.findIndex(p => p.id === id);

  if (index === -1) return res.status(404).json({ error: "Producto no encontrado" });
  productos.splice(index, 1);
  res.json({ message: `Producto con id ${id} eliminado` });
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));