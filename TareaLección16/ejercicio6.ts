import express, { Request, Response } from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

let productos: { id: number; name: string }[] = [];

const productSchema = z.object({
  id: z.number(),
  name: z.string()
});

app.post("/products", (req: Request, res: Response) => {
  const result = productSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.errors });
  }
  productos.push(result.data);
  res.json(productos);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));