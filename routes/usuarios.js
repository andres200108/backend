import { Router } from "express";
import { pool } from "../db.js";
import bcrypt from "bcrypt";

const router = Router();

// ======================================================
// GET → Obtener todos los usuarios
// ======================================================
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM usuarios");
    res.json(rows);
  } catch (error) {
    console.error("❌ ERROR al obtener usuarios:", error);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
});

// ======================================================
// POST → Registrar usuario
// Ruta: /api/usuarios/register
// ======================================================
router.post("/register", async (req, res) => {
  try {
    console.log("📩 Datos recibidos EN REGISTRO:", req.body);

    const { login, password, nickname, email } = req.body;

    // Validación
    if (!login || !password || !nickname || !email) {
      return res
        .status(400)
        .json({ error: "Todos los campos son obligatorios" });
    }

    // Verificar si el usuario o email ya existen
    const [exist] = await pool.query(
      "SELECT id FROM usuarios WHERE login = ? OR email = ?",
      [login, email]
    );

    if (exist.length > 0) {
      return res.status(400).json({ error: "El usuario o email ya existe" });
    }

    // Hash de contraseña
    const hashed = await bcrypt.hash(password, 10);

    // Insert en DB
    const [result] = await pool.query(
      `INSERT INTO usuarios (login, password, nickname, email)
       VALUES (?, ?, ?, ?)`,
      [login, hashed, nickname, email]
    );

    res.json({
      message: "Usuario registrado con éxito",
      userId: result.insertId,
    });
  } catch (error) {
    console.error("❌ ERROR EN EL REGISTRO:", error);
    res.status(500).json({ error: "Error al registrar usuario" });
  }
});

// ======================================================
// POST → Login
// Ruta: /api/usuarios/login
// ======================================================
router.post("/login", async (req, res) => {
  try {
    console.log("📩 Datos recibidos EN LOGIN:", req.body);

    const { login, password } = req.body;

    if (!login || !password) {
      return res
        .status(400)
        .json({ error: "Login y password son obligatorios" });
    }

    // Buscar usuario
    const [rows] = await pool.query(
      "SELECT * FROM usuarios WHERE login = ?",
      [login]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: "Usuario no encontrado" });
    }

    const user = rows[0];

    // Comparar contraseña
    const validPass = await bcrypt.compare(password, user.password);

    if (!validPass) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
    }

    res.json({
      message: "Login exitoso",
      user: {
        id: user.id,
        login: user.login,
        nickname: user.nickname,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("❌ ERROR EN LOGIN:", error);
    res.status(500).json({ error: "Error al iniciar sesión" });
  }
});

export default router;

