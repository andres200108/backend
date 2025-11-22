import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { pool } from "../db.js";

const router = express.Router();

// =========================================
// CONFIGURACIÓN MULTER PARA SUBIDA DE IMÁGENES
// =========================================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "./uploads";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, uniqueSuffix);
  },
});

const upload = multer({ storage });

// =========================================
// CREAR POST
// =========================================
router.post("/", upload.single("imagen"), async (req, res) => {
  try {
    const { titulo, contenido, categoria_id, usuario_id, etiquetas } = req.body;
    const imagen = req.file ? req.file.filename : null;

    if (!usuario_id)
      return res.status(400).json({ error: "usuario_id es requerido" });

    const [result] = await pool.query(
      "INSERT INTO posts (titulo, contenido, categoria_id, usuario_id, imagen) VALUES (?, ?, ?, ?, ?)",
      [titulo, contenido, categoria_id, usuario_id, imagen]
    );

    const postId = result.insertId;

    // Guardar etiquetas si vienen en array
    if (etiquetas && Array.isArray(etiquetas)) {
      for (const etiquetaId of etiquetas) {
        await pool.query(
          "INSERT INTO posts_etiquetas (post_id, etiqueta_id) VALUES (?, ?)",
          [postId, etiquetaId]
        );
      }
    }

    res.json({ message: "Post creado correctamente", postId });
  } catch (error) {
    console.error("Error creando post:", error);
    res.status(500).json({ error: "Error creando post" });
  }
});

// =========================================
// OBTENER TODOS LOS POSTS
// =========================================
router.get("/", async (req, res) => {
  try {
    const [posts] = await pool.query(`
      SELECT
        p.*,
	p.fecha_publicacion,
        c.nombre_categoria,
        u.nickname AS nombre_usuario
      FROM posts p
      JOIN categorias c ON p.categoria_id = c.id
      JOIN usuarios u ON p.usuario_id = u.id
      ORDER BY p.id DESC
    `);

    // Obtener etiquetas de cada post
    for (let post of posts) {
      const [etiquetas] = await pool.query(
        `SELECT e.nombre_etiqueta
         FROM etiquetas e
         JOIN posts_etiquetas pe ON e.id = pe.etiqueta_id
         WHERE pe.post_id = ?`,
        [post.id]
      );

      post.etiquetas = etiquetas.map((e) => e.nombre_etiqueta);
    }

    res.json(posts);
  } catch (error) {
    console.error("Error obteniendo posts:", error);
    res.status(500).json({ error: "Error obteniendo posts" });
  }
});

// =========================================
// OBTENER COMENTARIOS DE UN POST
// =========================================
router.get("/:postId/comentarios", async (req, res) => {
  try {
    const { postId } = req.params;

    const [comentarios] = await pool.query(
      `SELECT c.id, c.cuerpo_comentario, u.nickname AS usuario
       FROM comentarios c
       JOIN usuarios u ON c.usuario_id = u.id
       WHERE c.post_id = ?
       ORDER BY c.id ASC`,
      [postId]
    );

    res.json(comentarios);
  } catch (error) {
    console.error("Error consultando comentarios:", error);
    res.status(500).json({ error: "Error obteniendo comentarios" });
  }
});

// =========================================
// AGREGAR COMENTARIO
// =========================================
router.post("/:postId/comentarios", async (req, res) => {
  try {
    const { postId } = req.params;
    const { usuario_id, cuerpo_comentario } = req.body;

    if (!usuario_id || !cuerpo_comentario)
      return res.status(400).json({ error: "Datos incompletos" });

    await pool.query(
      `INSERT INTO comentarios (cuerpo_comentario, usuario_id, post_id)
       VALUES (?, ?, ?)`,
      [cuerpo_comentario, usuario_id, postId]
    );

    res.json({ message: "Comentario agregado" });
  } catch (error) {
    console.error("Error agregando comentario:", error);
    res.status(500).json({ error: "Error agregando comentario" });
  }
});

// =========================================
// ELIMINAR POST
// =========================================
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Borrar etiquetas asociadas
    await pool.query("DELETE FROM posts_etiquetas WHERE post_id = ?", [id]);

    // Borrar comentarios asociados
    await pool.query("DELETE FROM comentarios WHERE post_id = ?", [id]);

    // Borrar el post
    await pool.query("DELETE FROM posts WHERE id = ?", [id]);

    res.json({ message: "Post eliminado correctamente" });
  } catch (error) {
    console.error("Error eliminando post:", error);
    res.status(500).json({ error: "Error eliminando post" });
  }
});

export default router;

