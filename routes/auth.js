import { Router } from "express";
import { pool } from "../db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const router = Router();

router.post("/login", async (req, res) => {
  const { email, clave } = req.body;

  const [rows] = await pool.query("SELECT * FROM usuarios WHERE email = ?", [email]);

  if (rows.length === 0) return res.status(400).json({ error: "Usuario no existe" });

  const user = rows[0];

  const passwordCorrect = await bcrypt.compare(clave, user.clave);

  if (!passwordCorrect) return res.status(400).json({ error: "Contraseña incorrecta" });

  const token = jwt.sign({ id: user.id, email: user.email }, "secreto", { expiresIn: "1d" });

  res.json({ token, user });
});

export default router;

