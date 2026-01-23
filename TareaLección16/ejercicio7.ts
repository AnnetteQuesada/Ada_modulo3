import express, { Request, Response } from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

let tareas: { title: string; completed: boolean }[] = [];

const taskSchema = z.object({
  title: z.string(),
  completed: z.boolean().default(false)
});

app.post("/tasks", (req: Request, res: Response) => {
  const result = taskSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.errors });
  }
  tareas.push(result.data);
  res.json(tareas);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));