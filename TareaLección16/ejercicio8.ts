import express from "express";
import cors from "cors";

const app = express();
app.use(cors()); // Permitir cualquier origen

app.get("/data", (req, res) => {
  res.json({ message: "Datos accesibles desde cualquier origen" });
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));