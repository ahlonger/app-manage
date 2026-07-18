const taskService = require('../services/task.service');
const { sendResponse } = require('../utils/response');
const { getPagination, getPagingData } = require('../utils/pagination');

const createTask = async (req, res, next) => {
  try {
    const task = await taskService.createTask(req.user.id, req.body);
    return sendResponse(res, 201, 'Task created successfully', task);
  } catch (error) {
    next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const { page, limit, search, status, priority, sortBy, sortOrder } = req.query;
    const { skip, take, page: currentPage, limit: currentLimit } = getPagination(page, limit);

    const { tasks, total } = await taskService.getTasks(req.user.id, {
      search,
      status,
      priority,
      skip,
      take,
      sortBy,
      sortOrder,
    });

    const meta = getPagingData(total, currentPage, currentLimit);
    return sendResponse(res, 200, 'Tasks fetched successfully', tasks, meta);
  } catch (error) {
    next(error);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const task = await taskService.getTaskById(req.user.id, req.params.id);
    return sendResponse(res, 200, 'Task fetched successfully', task);
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const task = await taskService.updateTask(req.user.id, req.params.id, req.body);
    return sendResponse(res, 200, 'Task updated successfully', task);
  } catch (error) {
    next(error);
  }
};

const updateTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const task = await taskService.updateTaskStatus(req.user.id, req.params.id, status);
    return sendResponse(res, 200, 'Task status updated successfully', task);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    await taskService.deleteTask(req.user.id, req.params.id);
    return sendResponse(res, 200, 'Task deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  updateTaskStatus,
  deleteTask,
};
