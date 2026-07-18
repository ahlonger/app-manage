const prisma = require('../config/db');
const ApiError = require('../utils/apiError');

const createTask = async (userId, taskData) => {
  const { title, description, status, deadline, priority } = taskData;

  const task = await prisma.task.create({
    data: {
      title,
      description,
      status,
      deadline: deadline ? new Date(deadline) : null,
      priority,
      userId,
    },
  });

  return task;
};

const getTasks = async (userId, queryParams) => {
  const { search, status, priority, skip, take, sortBy, sortOrder } = queryParams;

  const where = {
    userId,
    ...(status && { status }),
    ...(priority && { priority }),
    ...(search && {
      OR: [
        { title: { contains: search } },
        { description: { contains: search } },
      ],
    }),
  };

  const orderBy = {
    [sortBy || 'createdAt']: sortOrder || 'desc',
  };

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      skip,
      take,
      orderBy,
    }),
    prisma.task.count({ where }),
  ]);

  return { tasks, total };
};

const getTaskById = async (userId, taskId) => {
  const task = await prisma.task.findFirst({
    where: {
      id: parseInt(taskId),
      userId,
    },
  });

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  return task;
};

const updateTask = async (userId, taskId, updateData) => {
  const { title, description, status, deadline, priority } = updateData;

  // Verify ownership
  await getTaskById(userId, taskId);

  const task = await prisma.task.update({
    where: { id: parseInt(taskId) },
    data: {
      ...(title && { title }),
      ...(description !== undefined && { description }),
      ...(status && { status }),
      ...(deadline !== undefined && { deadline: deadline ? new Date(deadline) : null }),
      ...(priority && { priority }),
    },
  });

  return task;
};

const updateTaskStatus = async (userId, taskId, status) => {
  // Verify ownership
  await getTaskById(userId, taskId);

  const task = await prisma.task.update({
    where: { id: parseInt(taskId) },
    data: { status },
  });

  return task;
};

const deleteTask = async (userId, taskId) => {
  // Verify ownership
  await getTaskById(userId, taskId);

  await prisma.task.delete({
    where: { id: parseInt(taskId) },
  });

  return true;
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  updateTaskStatus,
  deleteTask,
};
