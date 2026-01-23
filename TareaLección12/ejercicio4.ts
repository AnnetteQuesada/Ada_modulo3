const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("¡Bienvenida al servidor de Express!");
});

app.use((req, res) => {
    res.status(404).send("Ruta no encontrada");
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});