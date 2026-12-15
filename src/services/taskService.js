/**
 * Task Service Layer
 * 
 * This service handles all business logic related to tasks.
 * It reads from and writes to the JSON data store.
 * Controllers call these methods to perform operations.
 */

const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const TASKS_FILE = path.join(DATA_DIR, 'tasks.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize tasks file if it doesn't exist
function initializeTasksFile() {
  if (!fs.existsSync(TASKS_FILE)) {
    fs.writeFileSync(TASKS_FILE, JSON.stringify([], null, 2));
  }
}

/**
 * Read all tasks from the JSON file
 * @returns {Array} Array of task objects
 */
function getAllTasks() {
  initializeTasksFile();
  try {
    const data = fs.readFileSync(TASKS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading tasks file:', error);
    return [];
  }
}

/**
 * Write tasks to the JSON file
 * @param {Array} tasks - Array of task objects
 */
function saveTasks(tasks) {
  try {
    fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
  } catch (error) {
    console.error('Error writing tasks file:', error);
  }
}

/**
 * Create a new task
 * @param {string} title - Task title
 * @param {string} description - Task description
 * @param {string} priority - Task priority ('low', 'medium', or 'high')
 * @returns {Object} The created task
 */
function createTask(title, description = '', priority = 'medium') {
  if (!title || typeof title !== 'string' || title.trim() === '') {
    throw new Error('Task title is required and must be a non-empty string');
  }
  if (!['low', 'medium', 'high'].includes(priority)) {
    throw new Error("Task priority must be 'low', 'medium', or 'high'");
  }

  const tasks = getAllTasks();
  const newTask = {
    id: uuidv4(),
    title: title.trim(),
    description: description.trim(),
    status: 'todo', // 'todo' or 'done'
    priority,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  tasks.push(newTask);
  saveTasks(tasks);
  return newTask;
}

/**
 * Get a task by ID
 * @param {string} id - Task ID
 * @returns {Object|null} Task object or null if not found
 */
function getTaskById(id) {
  const tasks = getAllTasks();
  return tasks.find(task => task.id === id) || null;
}

/**
 * Update a task
 * @param {string} id - Task ID
 * @param {Object} updates - Object containing fields to update
 * @returns {Object|null} Updated task or null if not found
 */
function updateTask(id, updates) {
  const tasks = getAllTasks();
  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return null;
  }

  const allowedFields = ['title', 'description', 'status', 'priority'];
  const updateData = {};

  for (const field of allowedFields) {
    if (field in updates) {
      updateData[field] = updates[field];
    }
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    ...updateData,
    updatedAt: new Date().toISOString()
  };

  saveTasks(tasks);
  return tasks[taskIndex];
}

/**
 * Delete a task
 * @param {string} id - Task ID
 * @returns {boolean} True if deleted, false if not found
 */
function deleteTask(id) {
  const tasks = getAllTasks();
  const filteredTasks = tasks.filter(task => task.id !== id);

  if (filteredTasks.length === tasks.length) {
    return false; // Task not found
  }

  saveTasks(filteredTasks);
  return true;
}

/**
 * Search tasks by title or description
 * @param {string} query - Search query
 * @returns {Array} Array of matching tasks
 */
function searchTasks(query) {
  if (!query || typeof query !== 'string') {
    return getAllTasks();
  }

  const lowerQuery = query.toLowerCase().trim();
  const tasks = getAllTasks();

  return tasks.filter(task =>
    task.title.toLowerCase().includes(lowerQuery) ||
    task.description.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Filter tasks by status
 * @param {string} status - Task status ('todo' or 'done')
 * @returns {Array} Array of filtered tasks
 */
function filterTasksByStatus(status) {
  if (!status || !['todo', 'done'].includes(status)) {
    return getAllTasks();
  }

  const tasks = getAllTasks();
  return tasks.filter(task => task.status === status);
}

/**
 * Get task statistics
 * @returns {Object} Statistics about tasks
 */
function getTaskStats() {
  const tasks = getAllTasks();
  const completed = tasks.filter(t => t.status === 'done').length;
  const total = tasks.length;
  const remaining = total - completed;

  return {
    total,
    completed,
    remaining,
    percentageComplete: total === 0 ? 0 : Math.round((completed / total) * 100)
  };
}

module.exports = {
  getAllTasks,
  createTask,
  getTaskById,
  updateTask,
  deleteTask,
  searchTasks,
  filterTasksByStatus,
  getTaskStats
};
