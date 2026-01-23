import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

let usuarios = [
  { id: 1, name: "Juan", email: "Juan@example.com" },
  { id: 2, name: "Carlos", email: "carlos@gmail.com" }
];

app.get("/users/domain", (req: Request, res: Response) => {
  const { domain } = req.query;
  if (!domain) return res.status(400).json({ error: "Debe proporcionar un dominio" });

  const count = usuarios.filter(u => u.email.endsWith(domain as string)).length;
  res.json({ domain, count });
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));