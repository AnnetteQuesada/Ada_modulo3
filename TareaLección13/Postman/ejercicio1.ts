import { Router, Request, Response } from "express";

const userRouter = Router();

// Lista de usuarios simulada
const usuarios = [
  { id: 1, name: "Annette", email: "annette@example.com" },
  { id: 2, name: "Carlos", email: "carlos@example.com" }
];

// GET /users → lista de usuarios
userRouter.get("/users", (req: Request, res: Response) => {
  res.json(usuarios);
});

// GET /users/:id → usuario por ID
userRouter.get("/users/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }
  res.json(usuario);
});

export default userRouter;