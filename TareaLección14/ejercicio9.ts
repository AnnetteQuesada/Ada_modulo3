import express, { Request, Response } from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.get("/external/users", async (req: Request, res: Response) => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await response.json();
  res.json(data);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));