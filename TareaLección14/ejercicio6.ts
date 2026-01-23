import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

let usuarios = [
  { id: 1, name: "Carlos", email: "carlos@example.com" },
  { id: 2, name: "Juan", email: "Juan@example.com" }
];

app.get("/users/sorted", (req: Request, res: Response) => {
  const { order } = req.query;
  let lista = [...usuarios];

  lista.sort((a, b) => a.name.localeCompare(b.name));
  if (order === "desc") lista.reverse();

  res.json(lista);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));