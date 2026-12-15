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

const STATUSES = ['todo', 'done'];
const PRIORITIES = ['low', 'medium', 'high'];
const TITLE_MAX_LENGTH = 200;
const DESCRIPTION_MAX_LENGTH = 2000;

/**
 * Error thrown when client input is invalid. Controllers map it to HTTP 400.
 */
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
    this.status = 400;
  }
}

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
 * Read all tasks from the JSON file.
 *
 * Throws if the file is unreadable or corrupt, rather than returning an empty
 * list: returning [] would cause the next write to silently wipe every task.
 * @returns {Array} Array of task objects
 */
function getAllTasks() {
  initializeTasksFile();
  const raw = fs.readFileSync(TASKS_FILE, 'utf-8');
  if (raw.trim() === '') {
    return [];
  }
  const tasks = JSON.parse(raw);
  if (!Array.isArray(tasks)) {
    throw new Error('Task data file is corrupt: expected a JSON array');
  }
  return tasks;
}

/**
 * Write tasks to the JSON file. Errors propagate so the API never reports a
 * save that did not happen.
 * @param {Array} tasks - Array of task objects
 */
function saveTasks(tasks) {
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
}

// ---------- Validation helpers ----------

function validateTitle(title) {
  if (typeof title !== 'string' || title.trim() === '') {
    throw new ValidationError('Task title is required and must be a non-empty string');
  }
  const trimmed = title.trim();
  if (trimmed.length > TITLE_MAX_LENGTH) {
    throw new ValidationError(`Task title must be ${TITLE_MAX_LENGTH} characters or fewer`);
  }
  return trimmed;
}

function validateDescription(description) {
  if (description === undefined || description === null) {
    return '';
  }
  if (typeof description !== 'string') {
    throw new ValidationError('Task description must be a string');
  }
  const trimmed = description.trim();
  if (trimmed.length > DESCRIPTION_MAX_LENGTH) {
    throw new ValidationError(`Task description must be ${DESCRIPTION_MAX_LENGTH} characters or fewer`);
  }
  return trimmed;
}

function validateStatus(status) {
  if (!STATUSES.includes(status)) {
    throw new ValidationError(`Status must be one of: ${STATUSES.join(', ')}`);
  }
  return status;
}

function validatePriority(priority) {
  if (!PRIORITIES.includes(priority)) {
    throw new ValidationError(`Priority must be one of: ${PRIORITIES.join(', ')}`);
  }
  return priority;
}

/**
 * Create a new task
 * @param {string} title - Task title
 * @param {string} description - Task description
 * @param {string} priority - 'low' | 'medium' | 'high' (default 'medium')
 * @returns {Object} The created task
 */
function createTask(title, description = '', priority = 'medium') {
  const now = new Date().toISOString();
  const newTask = {
    id: uuidv4(),
    title: validateTitle(title),
    description: validateDescription(description),
    status: 'todo', // 'todo' or 'done'
    priority: validatePriority(priority === undefined || priority === null ? 'medium' : priority),
    createdAt: now,
    updatedAt: now
  };

  const tasks = getAllTasks();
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
  const validators = {
    title: validateTitle,
    description: validateDescription,
    status: validateStatus,
    priority: validatePriority
  };

  const updateData = {};
  for (const [field, validate] of Object.entries(validators)) {
    if (Object.prototype.hasOwnProperty.call(updates, field)) {
      updateData[field] = validate(updates[field]);
    }
  }

  if (Object.keys(updateData).length === 0) {
    throw new ValidationError(
      `No updatable fields provided. Allowed fields: ${Object.keys(validators).join(', ')}`
    );
  }

  const tasks = getAllTasks();
  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return null;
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
  const tasks = getAllTasks();
  if (!query || typeof query !== 'string' || query.trim() === '') {
    return tasks;
  }

  const lowerQuery = query.toLowerCase().trim();
  return tasks.filter(task =>
    String(task.title || '').toLowerCase().includes(lowerQuery) ||
    String(task.description || '').toLowerCase().includes(lowerQuery)
  );
}

/**
 * Filter tasks by status
 * @param {string} status - Task status ('todo' or 'done')
 * @returns {Array} Array of filtered tasks
 */
function filterTasksByStatus(status) {
  const tasks = getAllTasks();
  if (!STATUSES.includes(status)) {
    return tasks;
  }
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
  getTaskStats,
  ValidationError,
  STATUSES,
  PRIORITIES,
  TITLE_MAX_LENGTH,
  DESCRIPTION_MAX_LENGTH
};
