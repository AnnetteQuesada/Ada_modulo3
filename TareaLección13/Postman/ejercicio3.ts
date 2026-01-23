import express from "express";
import userRouter from "./userRouter";
import productRouter from "./productRouter";

const app = express();
const PORT = 3000;

// Middleware para JSON
app.use(express.json());

// Conectar routers
app.use(userRouter);
app.use(productRouter);

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});