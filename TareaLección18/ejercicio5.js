const express = require("express");
const app = express();
const PORT = 3000;

// Ruta raíz de ejemplo
app.get("/", (req, res) => {
  res.json({ message: "Bienvenida al servidor!" });
});

// Middleware para rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada." });
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));