const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Endpoint de prueba
app.get("/api/message", (req, res) => {
  res.json({ message: "¡Hola desde la API REST!" });
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));