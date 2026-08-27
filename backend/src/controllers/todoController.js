const Todo = require('../models/Todo');

// @desc    Get all todos with filtering, search & sorting
// @route   GET /api/todos
// @access  Public
const getTodos = async (req, res, next) => {
  try {
    const { search, status, category, priority, sortBy = 'createdAt', order = 'desc' } = req.query;

    const filter = {};

    // Filter by status (completed / active)
    if (status === 'completed') {
      filter.completed = true;
    } else if (status === 'active') {
      filter.completed = false;
    }

    // Filter by category
    if (category && category !== 'All') {
      filter.category = category;
    }

    // Filter by priority
    if (priority && priority !== 'All') {
      filter.priority = priority.toLowerCase();
    }

    // Search by title or description
    if (search && search.trim() !== '') {
      filter.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    // Sorting
    const sortOrder = order === 'asc' ? 1 : -1;
    const sortOptions = {};

    if (sortBy === 'priority') {
      // Custom priority sorting can also be handled in memory or standard
      sortOptions.priority = sortOrder;
    } else if (sortBy === 'dueDate') {
      sortOptions.dueDate = sortOrder;
    } else if (sortBy === 'title') {
      sortOptions.title = sortOrder;
    } else {
      sortOptions.createdAt = sortOrder;
    }

    const todos = await Todo.find(filter).sort(sortOptions);

    res.status(200).json({
      success: true,
      count: todos.length,
      data: todos,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single todo by ID
// @route   GET /api/todos/:id
// @access  Public
const getTodoById = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        error: `Todo not found with id of ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new todo
// @route   POST /api/todos
// @access  Public
const createTodo = async (req, res, next) => {
  try {
    const { title, description, priority, category, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a title for the task',
      });
    }

    const newTodo = await Todo.create({
      title: title.trim(),
      description: description ? description.trim() : '',
      priority: priority || 'medium',
      category: category || 'General',
      dueDate: dueDate ? new Date(dueDate) : null,
    });

    res.status(201).json({
      success: true,
      data: newTodo,
      message: 'Task created successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update existing todo
// @route   PUT /api/todos/:id
// @access  Public
const updateTodo = async (req, res, next) => {
  try {
    let todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        error: `Todo not found with id of ${req.params.id}`,
      });
    }

    const { title, description, completed, priority, category, dueDate } = req.body;

    const updates = {};
    if (title !== undefined) updates.title = title.trim();
    if (description !== undefined) updates.description = description.trim();
    if (priority !== undefined) updates.priority = priority;
    if (category !== undefined) updates.category = category;
    if (dueDate !== undefined) updates.dueDate = dueDate ? new Date(dueDate) : null;
    if (completed !== undefined) {
      updates.completed = completed;
      updates.completedAt = completed ? new Date() : null;
    }

    todo = await Todo.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: todo,
      message: 'Task updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle todo completion status
// @route   PATCH /api/todos/:id/toggle
// @access  Public
const toggleTodoStatus = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        error: `Todo not found with id of ${req.params.id}`,
      });
    }

    const nextCompleted = !todo.completed;
    todo.completed = nextCompleted;
    todo.completedAt = nextCompleted ? new Date() : null;

    await todo.save();

    res.status(200).json({
      success: true,
      data: todo,
      message: nextCompleted ? 'Task marked as completed' : 'Task marked as active',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a todo
// @route   DELETE /api/todos/:id
// @access  Public
const deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        error: `Todo not found with id of ${req.params.id}`,
      });
    }

    await todo.deleteOne();

    res.status(200).json({
      success: true,
      data: {},
      message: 'Task deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Clear all completed todos
// @route   DELETE /api/todos/actions/clear-completed
// @access  Public
const clearCompleted = async (req, res, next) => {
  try {
    const result = await Todo.deleteMany({ completed: true });

    res.status(200).json({
      success: true,
      count: result.deletedCount,
      message: `Cleared ${result.deletedCount} completed task(s)`,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard metrics / stats
// @route   GET /api/todos/stats/overview
// @access  Public
const getStats = async (req, res, next) => {
  try {
    const total = await Todo.countDocuments();
    const completed = await Todo.countDocuments({ completed: true });
    const active = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    const highPriority = await Todo.countDocuments({ priority: 'high', completed: false });
    const mediumPriority = await Todo.countDocuments({ priority: 'medium', completed: false });
    const lowPriority = await Todo.countDocuments({ priority: 'low', completed: false });

    // Category breakdown
    const categoryStats = await Todo.aggregate([
      {
        $group: {
          _id: '$category',
          total: { $sum: 1 },
          completed: { $sum: { $cond: ['$completed', 1, 0] } },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        total,
        completed,
        active,
        completionRate,
        priorities: {
          high: highPriority,
          medium: mediumPriority,
          low: lowPriority,
        },
        categories: categoryStats,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  toggleTodoStatus,
  deleteTodo,
  clearCompleted,
  getStats,
};
