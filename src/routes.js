const express = require('express');
const { pool } = require('./db');
const { validateStudent } = require('./validate');

const router = express.Router();

// REGISTER - create a student
router.post('/students', async (req, res, next) => {
  try {
    const errors = validateStudent(req.body);
    if (errors.length) return res.status(400).json({ success: false, errors });

    const { name, email, phone, department, year } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO students (name, email, phone, department, year) VALUES (?, ?, ?, ?, ?)',
      [name.trim(), email.trim().toLowerCase(), phone, department.trim(), year]
    );
    const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, message: 'Student registered', data: rows[0] });
  } catch (err) {
    next(err);
  }
});

// RETRIEVE - all students (optional ?search=)
router.get('/students', async (req, res, next) => {
  try {
    const { search } = req.query;
    let rows;
    if (search) {
      const like = `%${search}%`;
      [rows] = await pool.execute(
        'SELECT * FROM students WHERE name LIKE ? OR email LIKE ? OR department LIKE ? ORDER BY id DESC',
        [like, like, like]
      );
    } else {
      [rows] = await pool.execute('SELECT * FROM students ORDER BY id DESC');
    }
    res.json({ success: true, count: rows.length, data: rows });
  } catch (err) {
    next(err);
  }
});

// RETRIEVE - one student
router.get('/students/:id', async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Student not found' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
});

// UPDATE
router.put('/students/:id', async (req, res, next) => {
  try {
    const errors = validateStudent(req.body);
    if (errors.length) return res.status(400).json({ success: false, errors });

    const { name, email, phone, department, year } = req.body;
    const [result] = await pool.execute(
      'UPDATE students SET name=?, email=?, phone=?, department=?, year=? WHERE id=?',
      [name.trim(), email.trim().toLowerCase(), phone, department.trim(), year, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Student not found' });

    const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Student updated', data: rows[0] });
  } catch (err) {
    next(err);
  }
});

// DELETE
router.delete('/students/:id', async (req, res, next) => {
  try {
    const [result] = await pool.execute('DELETE FROM students WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Student not found' });
    res.json({ success: true, message: 'Student deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
