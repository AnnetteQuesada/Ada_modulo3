const express = require("express");
const { z } = require("zod");
const app = express();
app.use(express.json());

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

app.post("/login", (req, res) => {
  const result = loginSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.errors });
  }
  res.json({ message: "Usuario autenticado" });
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));