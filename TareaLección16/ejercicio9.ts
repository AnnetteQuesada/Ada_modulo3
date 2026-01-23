import express from "express";
import cors from "cors";

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));

app.get("/secure-data", (req, res) => {
  res.json({ message: "Acceso permitido solo desde http://localhost:3000" });
});

app.listen(4000, () => console.log("Servidor en puerto 4000"));