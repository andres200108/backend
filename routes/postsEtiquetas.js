import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

/**
 * Obtener todas las relaciones post-etiqueta
 */
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM posts_etiquetas");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener posts_etiquetas" });
  }
});

/**
 * Obtener las etiquetas de un post
 */
router.get("/post/:post_id", async (req, res) => {
  try {
    const { post_id } = req.params;

    const [rows] = await pool.query(
      `SELECT pe.id, e.nombre_etiqueta
       FROM posts_etiquetas pe
       INNER JOIN etiquetas e ON pe.etiqueta_id = e.id
       WHERE pe.post_id = ?`,
      [post_id]
    );

    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener etiquetas del post" });
  }
});

export default router;

