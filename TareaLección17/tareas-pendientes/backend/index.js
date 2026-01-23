const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const tasksRouter = require("./routes/tasks");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors()); // habilitar CORS
app.use(bodyParser.json());

// Rutas
app.use("/tasks", tasksRouter);

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});