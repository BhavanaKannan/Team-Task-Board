/**
 * Task Controller
 *
 * This controller handles HTTP requests and responses.
 * It calls the task service to perform business logic,
 * then sends back formatted responses to the client.
 */

const taskService = require('../services/taskService');

/**
 * Send a consistent error response. Validation errors become 400s with the
 * validation message; anything else is logged and becomes a generic 500.
 */
function sendError(res, error, fallbackLabel) {
  if (error instanceof taskService.ValidationError) {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: error.message
    });
  }

  console.error(`${fallbackLabel}:`, error);
  return res.status(500).json({
    success: false,
    error: fallbackLabel,
    message: process.env.NODE_ENV === 'production'
      ? 'An unexpected error occurred'
      : error.message
  });
}

function sendNotFound(res, id) {
  return res.status(404).json({
    success: false,
    error: 'Task not found',
    message: `No task with ID: ${id}`
  });
}

/**
 * GET /api/tasks - Retrieve all tasks
 */
function getAllTasks(req, res) {
  try {
    const tasks = taskService.getAllTasks();
    res.status(200).json({
      success: true,
      data: tasks
    });
  } catch (error) {
    sendError(res, error, 'Failed to retrieve tasks');
  }
}

/**
 * POST /api/tasks - Create a new task
 */
function createTask(req, res) {
  try {
    const { title, description, priority } = req.body || {};
    const newTask = taskService.createTask(title, description, priority);
    res.status(201).json({
      success: true,
      data: newTask,
      message: 'Task created successfully'
    });
  } catch (error) {
    sendError(res, error, 'Failed to create task');
  }
}

/**
 * GET /api/tasks/:id - Get a specific task
 */
function getTaskById(req, res) {
  try {
    const { id } = req.params;
    const task = taskService.getTaskById(id);

    if (!task) {
      return sendNotFound(res, id);
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    sendError(res, error, 'Failed to retrieve task');
  }
}

/**
 * PUT /api/tasks/:id - Update a task
 */
function updateTask(req, res) {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (!updates || typeof updates !== 'object' || Array.isArray(updates) ||
        Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'No fields to update'
      });
    }

    const updatedTask = taskService.updateTask(id, updates);

    if (!updatedTask) {
      return sendNotFound(res, id);
    }

    res.status(200).json({
      success: true,
      data: updatedTask,
      message: 'Task updated successfully'
    });
  } catch (error) {
    sendError(res, error, 'Failed to update task');
  }
}

/**
 * DELETE /api/tasks/:id - Delete a task
 */
function deleteTask(req, res) {
  try {
    const { id } = req.params;
    const deleted = taskService.deleteTask(id);

    if (!deleted) {
      return sendNotFound(res, id);
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    sendError(res, error, 'Failed to delete task');
  }
}

/**
 * GET /api/tasks/search/:query - Search tasks
 */
function searchTasks(req, res) {
  try {
    const { query } = req.params;
    const results = taskService.searchTasks(query);

    res.status(200).json({
      success: true,
      data: results,
      count: results.length
    });
  } catch (error) {
    sendError(res, error, 'Failed to search tasks');
  }
}

/**
 * GET /api/tasks/filter/:status - Filter tasks by status
 */
function filterByStatus(req, res) {
  try {
    const { status } = req.params;

    if (!taskService.STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status',
        message: "Status must be 'todo' or 'done'"
      });
    }

    const results = taskService.filterTasksByStatus(status);

    res.status(200).json({
      success: true,
      data: results,
      count: results.length
    });
  } catch (error) {
    sendError(res, error, 'Failed to filter tasks');
  }
}

/**
 * GET /api/tasks/stats - Get task statistics
 */
function getStats(req, res) {
  try {
    const stats = taskService.getTaskStats();
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    sendError(res, error, 'Failed to get statistics');
  }
}

module.exports = {
  getAllTasks,
  createTask,
  getTaskById,
  updateTask,
  deleteTask,
  searchTasks,
  filterByStatus,
  getStats
};
