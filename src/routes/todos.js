const express = require('express');
const router = express.Router();
const todosData = require('../data/todos');

// GET /api/todos - Get all todos
router.get('/', (req, res) => {
  res.json(todosData.getAll());
});

// GET /api/todos/:id - Get a single todo
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todosData.getById(id);
  
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  
  res.json(todo);
});

// POST /api/todos - Create a new todo
router.post('/', (req, res) => {
  const { title } = req.body;
  
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }
  
  const todo = todosData.create(title);
  res.status(201).json(todo);
});

// PUT /api/todos/:id - Update a todo
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, completed } = req.body;
  
  const changes = {};
  if (title !== undefined) changes.title = title;
  if (completed !== undefined) changes.completed = completed;
  
  const updated = todosData.update(id, changes);
  
  if (!updated) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  
  res.json(updated);
});

// DELETE /api/todos/:id - Delete a todo
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const deleted = todosData.remove(id);
  
  if (!deleted) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  
  res.status(204).send();
});

module.exports = router;
