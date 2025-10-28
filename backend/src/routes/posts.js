import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

router.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM posts ORDER BY created_at DESC;');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { title, body } = req.body;
  if (!title || !body) return res.status(400).json({ error: 'title and body are required' });
  const { rows } = await pool.query(
    'INSERT INTO posts (title, body) VALUES ($1, $2) RETURNING *;',
    [title, body]
  );
  res.status(201).json(rows[0]);
});

export default router;
