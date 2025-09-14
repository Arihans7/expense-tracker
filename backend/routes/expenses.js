const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');

// GET /api/expenses
router.get('/', async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch(err) { res.status(500).json({ message: err.message }); }
});

// POST /api/expenses
router.post('/', async (req, res) => {
  const { title, amount, category, date } = req.body;
  const expense = new Expense({ title, amount, category, date });
  try {
    const saved = await expense.save();
    res.status(201).json(saved);
  } catch(err) { res.status(400).json({ message: err.message }); }
});

// DELETE /api/expenses/:id
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Expense.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted', id: deleted._id });
  } catch(err) { res.status(500).json({ message: err.message }); }
});

// Optional: GET /api/expenses/summary
router.get('/summary', async (req, res) => {
  try {
    const summary = await Expense.aggregate([
      { $group: { _id: '$category', total: { $sum: '$amount' } } }
    ]);
    res.json(summary);
  } catch(err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
