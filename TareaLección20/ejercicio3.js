const express = require("express");
const app = express();

app.get("/productos", (req, res) => {
  res.json([{ id: 1, name: "Laptop" }, { id: 2, name: "Mouse" }]);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));