import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// =====================================
// OBTENER TODAS LAS ETIQUETAS
// GET /api/post-etiquetas
// =====================================
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM etiquetas");
    res.json(rows);
  } catch (err) {
    console.error("Error al obtener etiquetas:", err);
    res.status(500).json({ error: "Error al obtener etiquetas" });
  }
});

// =====================================
// CREAR NUEVA ETIQUETA
// POST /api/post-etiquetas
// =====================================
router.post("/", async (req, res) => {
  try {
    const { nombre_etiqueta } = req.body;

    if (!nombre_etiqueta) {
      return res.status(400).json({ error: "El nombre de la etiqueta es obligatorio" });
    }

    // Verificar si ya existe
    const [exist] = await pool.query(
      "SELECT * FROM etiquetas WHERE nombre_etiqueta = ?",
      [nombre_etiqueta]
    );

    if (exist.length > 0) {
      return res.status(400).json({ error: "La etiqueta ya existe" });
    }

    // Insertar nueva etiqueta
    const [result] = await pool.query(
      "INSERT INTO etiquetas(nombre_etiqueta) VALUES (?)",
      [nombre_etiqueta]
    );

    res.json({ message: "Etiqueta creada con éxito", etiquetaId: result.insertId });
  } catch (err) {
    console.error("Error al crear etiqueta:", err);
    res.status(500).json({ error: "Error al crear etiqueta" });
  }
});

export default router;

