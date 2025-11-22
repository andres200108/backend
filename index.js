import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { pool } from "./db.js"; // Tu configuración de mysql2
import usuariosRoutes from "./routes/usuarios.js";
import postsRoutes from "./routes/posts.js";
import categoriasRoutes from "./routes/categorias.js";
import etiquetasRoutes from "./routes/etiquetas.js";
import comentariosRoutes from "./routes/comentarios.js";
import postsEtiquetasRoutes from "./routes/postsEtiquetas.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir imágenes subidas
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Rutas
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/posts", postsRoutes);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/etiquetas", etiquetasRoutes);
app.use("/api/comentarios", comentariosRoutes);
app.use("/api/posts_etiquetas", postsEtiquetasRoutes);

// Ruta raíz simple
app.get("/", (req, res) => {
  res.send("API del blog funcionando ✅");
});

// Error handling básico
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Error interno del servidor" });
});

// Arrancar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

