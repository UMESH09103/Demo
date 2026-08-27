const express = require('express');
const router = express.Router();
const {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  toggleTodoStatus,
  deleteTodo,
  clearCompleted,
  getStats,
} = require('../controllers/todoController');

// Stats endpoint
router.get('/stats/overview', getStats);

// Batch action endpoints
router.delete('/actions/clear-completed', clearCompleted);

// CRUD endpoints
router.route('/')
  .get(getTodos)
  .post(createTodo);

router.route('/:id')
  .get(getTodoById)
  .put(updateTodo)
  .delete(deleteTodo);

// Toggle completion status
router.patch('/:id/toggle', toggleTodoStatus);

module.exports = router;
