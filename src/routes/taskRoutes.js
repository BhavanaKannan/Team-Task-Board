/**
 * Task Routes
 * 
 * This file defines all the API endpoints for task operations.
 * Each route maps to a controller method.
 */

const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// Task CRUD operations
router.get('/', taskController.getAllTasks);
router.post('/', taskController.createTask);
router.get('/stats', taskController.getStats);
router.get('/search/:query', taskController.searchTasks);
router.get('/filter/:status', taskController.filterByStatus);
router.get('/:id', taskController.getTaskById);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;
