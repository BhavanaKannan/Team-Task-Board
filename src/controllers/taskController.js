/**
 * Task Controller
 * 
 * This controller handles HTTP requests and responses.
 * It calls the task service to perform business logic,
 * then sends back formatted responses to the client.
 */

const taskService = require('../services/taskService');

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
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve tasks',
      message: error.message
    });
  }
}

/**
 * POST /api/tasks - Create a new task
 */
function createTask(req, res) {
  try {
    const { title, description } = req.body;

    // Validation
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Task title is required and must be a non-empty string'
      });
    }

    const newTask = taskService.createTask(title, description);
    res.status(201).json({
      success: true,
      data: newTask,
      message: 'Task created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create task',
      message: error.message
    });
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
      return res.status(404).json({
        success: false,
        error: 'Task not found',
        message: `No task with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve task',
      message: error.message
    });
  }
}

/**
 * PUT /api/tasks/:id - Update a task
 */
function updateTask(req, res) {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'No fields to update'
      });
    }

    if ('title' in updates && (typeof updates.title !== 'string' || updates.title.trim() === '')) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Task title must be a non-empty string'
      });
    }

    const updatedTask = taskService.updateTask(id, updates);

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
        message: `No task with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      data: updatedTask,
      message: 'Task updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update task',
      message: error.message
    });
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
      return res.status(404).json({
        success: false,
        error: 'Task not found',
        message: `No task with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete task',
      message: error.message
    });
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
    res.status(500).json({
      success: false,
      error: 'Failed to search tasks',
      message: error.message
    });
  }
}

/**
 * GET /api/tasks/filter/:status - Filter tasks by status
 */
function filterByStatus(req, res) {
  try {
    const { status } = req.params;

    if (!['todo', 'done'].includes(status)) {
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
    res.status(500).json({
      success: false,
      error: 'Failed to filter tasks',
      message: error.message
    });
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
    res.status(500).json({
      success: false,
      error: 'Failed to get statistics',
      message: error.message
    });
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
