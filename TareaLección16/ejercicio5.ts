import express, { Request, Response } from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

let usuarios: { id: number; name: string }[] = [];

const userSchema = z.object({
  id: z.number(),
  name: z.string()
});

app.post("/users", (req: Request, res: Response) => {
  const result = userSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.errors });
  }
  usuarios.push(result.data);
  res.json(usuarios);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));