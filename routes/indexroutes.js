import { Router } from "express";

// Importamos cada grupo de rutas
import usuariosRoutes from "./usuarios.js";
import categoriasRoutes from "./categorias.js";
import etiquetasRoutes from "./etiquetas.js";
import postsRoutes from "./posts.js";
import postsEtiquetasRoutes from "./postsEtiquetas.js"; // Nombre correcto del archivo
import comentariosRoutes from "./comentarios.js";
import authRoutes from "./auth.js";

const router = Router();

// Ruta principal de prueba
router.get("/", (req, res) => {
  res.send("API del Blog funcionando 🚀");
});

// Agrupamos las rutas de cada módulo
router.use("/usuarios", usuariosRoutes);
router.use("/categorias", categoriasRoutes);
router.use("/etiquetas", etiquetasRoutes);
router.use("/posts", postsRoutes);
router.use("/posts_etiquetas", postsEtiquetasRoutes); // Endpoint correcto
router.use("/comentarios", comentariosRoutes);
router.use("/auth", authRoutes);


export default router;

