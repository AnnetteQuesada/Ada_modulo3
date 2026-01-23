import express, { Request, Response } from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.get("/external/users/search", async (req: Request, res: Response) => {
  const { name } = req.query;
  if (!name) return res.status(400).json({ error: "Debe proporcionar un nombre" });

  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await response.json();

  const usuario = data.find((u: any) => u.name ===