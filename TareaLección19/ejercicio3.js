// Middleware para registrar solicitudes
function logger(req, res, next) {
  console.log(`Solicitud recibida: ${req.method} ${req.url}`);
  next();
}

app.use(logger); // Se aplica a todas las rutas