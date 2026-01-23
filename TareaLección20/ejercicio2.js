const express = require("express");
const { z } = require("zod");
const app = express();
app.use(express.json());

const userSchema = z.object({
  nombre: z.string().min(3),
  edad: z.number().int().positive()
});

app.post("/usuarios", (req, res) => {
  const result = userSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.errors });
  }
  res.json({ message: "Usuario válido", data: result.data });
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));