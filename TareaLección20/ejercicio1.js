const express = require("express");
const app = express();
const PORT = 3000;

app.get("/saludo", (req, res) => {
  res.json({ message: "¡Hola, bienvenid@ a la API!" });
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));