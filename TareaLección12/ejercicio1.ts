const express = require("express");
const app = express();
const PORT = 3000;

let usuarios = [
    { id: 1, name: "Juan", email: "Juan@example.com" },
    { id: 2, name: "Carlos", email: "carlos@example.com" }
];

app.get("/users", (req, res) => {
    res.json(usuarios);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});