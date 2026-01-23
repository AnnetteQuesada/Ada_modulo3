const express = require("express");
const app = express();
const PORT = 3000;

let usuarios = [
    { id: 1, name: "Juan", email: "Juan@example.com" },
    { id: 2, name: "Carlos", email: "carlos@example.com" }
];

app.get("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const usuario = usuarios.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json(usuario);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});