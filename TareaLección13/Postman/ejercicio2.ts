import { Router, Request, Response } from "express";

const productRouter = Router();

// Lista de productos simulada
const productos = [
  { id: 1, title: "Laptop", price: 1200 },
  { id: 2, title: "Mouse", price: 25 }
];

// GET /products → lista de productos
productRouter.get("/products", (req: Request, res: Response) => {
  res.json(productos);
});

// GET /products/:id → producto por ID
productRouter.get("/products/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const producto = productos.find(p => p.id === id);

  if (!producto) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }
  res.json(producto);
});

export default productRouter;