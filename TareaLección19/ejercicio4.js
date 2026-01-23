// Middleware de autenticación
function authMiddleware(req, res, next) {
  const token = req.headers.authorization;
  if (token !== "Bearer miTokenSecreto") {
    return res.status(401).json({ error: "No autorizado" });
  }
  next();
}

// Ruta protegida
app.get("/api/secure-data", authMiddleware, (req, res) => {
  res.json({ secret: "Este es un dato confidencial" });
});