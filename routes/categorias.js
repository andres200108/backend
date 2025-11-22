import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// =====================================
// OBTENER TODAS LAS CATEGORÍAS
// GET /api/categorias
// =====================================
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM categorias");
    res.json(rows);
  } catch (err) {
    console.error("Error al obtener categorías:", err);
    res.status(500).json({ error: "Error al obtener categorías" });
  }
});

// =====================================
// CREAR NUEVA CATEGORÍA
// POST /api/categorias
// =====================================
router.post("/", async (req, res) => {
  try {
    const { nombre_categoria } = req.body;

    if (!nombre_categoria) {
      return res.status(400).json({ error: "El nombre de la categoría es obligatorio" });
    }

    // Verificar si ya existe
    const [exist] = await pool.query(
      "SELECT * FROM categorias WHERE nombre_categoria = ?",
      [nombre_categoria]
    );

    if (exist.length > 0) {
      return res.status(400).json({ error: "La categoría ya existe" });
    }

    // Insertar nueva categoría
    const [result] = await pool.query(
      "INSERT INTO categorias(nombre_categoria) VALUES (?)",
      [nombre_categoria]
    );

    res.json({ message: "Categoría creada con éxito", categoriaId: result.insertId });
  } catch (err) {
    console.error("Error al crear categoría:", err);
    res.status(500).json({ error: "Error al crear categoría" });
  }
});

export default router;

