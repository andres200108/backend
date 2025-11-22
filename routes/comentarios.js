import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// =====================================
// OBTENER TODOS LOS COMENTARIOS DE UN POST
// GET /api/comentarios/:postId
// =====================================
router.get("/:postId", async (req, res) => {
  try {
    const { postId } = req.params;

    const [comentarios] = await pool.query(`
      SELECT c.id, c.cuerpo_comentario, u.nickname AS autor
      FROM comentarios c
      JOIN usuarios u ON c.usuario_id = u.id
      WHERE c.post_id = ?
      ORDER BY c.id ASC
    `, [postId]);

    res.json(comentarios);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Error al obtener comentarios" });
  }
});

// =====================================
// AGREGAR UN NUEVO COMENTARIO
// POST /api/comentarios
// =====================================
router.post("/", async (req, res) => {
  try {
    const { post_id, cuerpo_comentario, usuario_id } = req.body;

    if (!post_id || !cuerpo_comentario || !usuario_id) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    const [result] = await pool.query(`
      INSERT INTO comentarios (post_id, cuerpo_comentario, usuario_id)
      VALUES (?, ?, ?)
    `, [post_id, cuerpo_comentario, usuario_id]);

    res.json({ message: "Comentario agregado", comentarioId: result.insertId });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Error al agregar comentario" });
  }
});

export default router;

