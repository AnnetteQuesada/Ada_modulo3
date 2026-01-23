import express, { Request, Response, NextFunction } from "express";

const app = express();
app.use(express.json());

// Middleware de autenticación
function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(403).json({ error: "No autorizado" });
  }
  next();
}

// Endpoint protegido
app.get("/private", authMiddleware, (req: Request, res: Response) => {
  res.json({ message: "Acceso concedido: tienes un token válido" });
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));