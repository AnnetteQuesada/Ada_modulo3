import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

let usuarios = [
  { id: 1, name: "Juan", email: "Juan@example.com", age: 22 },
  { id: 2, name: "Carlos", email: "carlos@example.com", age: 30 }
];

app.get("/users/age", (req: Request, res: Response) => {
  const { minAge, maxAge } = req.query;
  if (!minAge || !maxAge) return res.status(400).json({ error: "Debe proporcionar minAge y maxAge" });

  const filtrados = usuarios.filter(u => u.age >= Number(minAge) && u.age <= Number(maxAge));
  res.json(filtrados);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));