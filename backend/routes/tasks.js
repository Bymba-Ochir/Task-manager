// backend/routes/tasks.js
const express = require('express');
const pool = require('../db');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Бүх route-д auth шаардлагатай
router.use(authMiddleware);

const VALID_STATUSES = ['todo', 'in_progress', 'done'];

// GET /api/tasks - хэрэглэгчийн бүх task
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC',
      [req.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Get tasks error:', err);
    res.status(500).json({ error: 'Task жагсаалт татахад алдаа гарлаа.' });
  }
});

// POST /api/tasks - шинэ task үүсгэх
router.post('/', async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Гарчиг заавал шаардлагатай.' });
    }
    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `Status нь: ${VALID_STATUSES.join(', ')} байх ёстой.` });
    }

    const result = await pool.query(
      `INSERT INTO tasks (user_id, title, description, status)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [req.userId, title.trim(), description || null, status || 'todo']
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Create task error:', err);
    res.status(500).json({ error: 'Task үүсгэхэд алдаа гарлаа.' });
  }
});

// PUT /api/tasks/:id - task засах
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `Status нь: ${VALID_STATUSES.join(', ')} байх ёстой.` });
    }

    // Эзэмшигч мөн эсэхийг шалгах
    const existing = await pool.query('SELECT * FROM tasks WHERE id = $1 AND user_id = $2', [id, req.userId]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Task олдсонгүй.' });
    }

    const current = existing.rows[0];
    const result = await pool.query(
      `UPDATE tasks SET title = $1, description = $2, status = $3, updated_at = NOW()
       WHERE id = $4 AND user_id = $5 RETURNING *`,
      [
        title !== undefined ? title.trim() : current.title,
        description !== undefined ? description : current.description,
        status !== undefined ? status : current.status,
        id,
        req.userId,
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Update task error:', err);
    res.status(500).json({ error: 'Task засахад алдаа гарлаа.' });
  }
});

// DELETE /api/tasks/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING id',
      [id, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task олдсонгүй.' });
    }

    res.json({ message: 'Task устгагдлаа.', id: result.rows[0].id });
  } catch (err) {
    console.error('Delete task error:', err);
    res.status(500).json({ error: 'Task устгахад алдаа гарлаа.' });
  }
});

module.exports = router;
