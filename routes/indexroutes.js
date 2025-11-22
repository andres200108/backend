import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

router.get('/', (req, res) => {
    res.send('Ruta principal funcionando 🚀');
});

router.get('/ping', async (req, res) => {
    const [resultado] = await pool.query('SELECT 1+1 AS result');
    console.log(resultado);
    res.json("resultado")
});

export default router;
