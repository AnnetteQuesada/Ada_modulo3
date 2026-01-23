import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

let usuarios: { id: number; name: string; email: string }[] = [];

app.post("/users", (req: Request, res: Response) => {
  const nuevosUsuarios = req.body;

  if (!Array.isArray(nuevosUsuarios)) return res.status(400).json({ error: "Debe enviar un arreglo de usuarios" });

  for (let i = 0; i < nuevosUsuarios.length; i++) {
    const { name, email } = nuevosUsuarios[i];
    if (!name || !email) {
      return res.status(400).json({ error: `Usuario en posición ${i} inválido` });
    }
    usuarios.push({ id: usuarios.length + 1, name, email });
  }

  res.json(usuarios);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));