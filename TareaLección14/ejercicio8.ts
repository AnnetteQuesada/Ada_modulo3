import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

let usuarios = [
  { id: 1, name: "Juan", email: "Juan@example.com", age: 22 },
  { id: 2, name: "Carlos", email: "carlos@example.com", age: 30 }
];

app.get("/users/stats", (req: Request, res: Response) => {
  const total = usuarios.length;
  const promedio = usuarios.reduce((acc, u) => acc + u.age, 0) / total;
  const joven = usuarios.reduce((min, u) => (u.age < min.age ? u : min));
  const viejo = usuarios.reduce((max, u) => (u.age > max.age ? u : max));

  res.json({ total, promedio, joven, viejo });
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));