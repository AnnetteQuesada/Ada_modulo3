const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let usuarios = [];

app.post("/users", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: "Faltan datos: name y email son obligatorios" });
    }

    const nuevoUsuario = { id: usuarios.length + 1, name, email };
    usuarios.push(nuevoUsuario);

    res.status(201).json(nuevoUsuario);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});