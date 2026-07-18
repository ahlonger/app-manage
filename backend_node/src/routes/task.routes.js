const express = require('express');
const { body, query } = require('express-validator');
const taskController = require('../controllers/task.controller');
const { validate } = require('../middleware/validation.middleware');
const { authenticate } = require('../middleware/auth.middleware');

const router = express.Router();

// All task routes require authentication
router.use(authenticate);

router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('status')
      .optional()
      .isIn(['TODO', 'IN_PROGRESS', 'COMPLETED'])
      .withMessage('Invalid status'),
    body('priority')
      .optional()
      .isIn(['LOW', 'MEDIUM', 'HIGH'])
      .withMessage('Invalid priority'),
    body('deadline').optional().isISO8601().withMessage('Invalid date format'),
  ],
  validate,
  taskController.createTask
);

router.get(
  '/',
  [
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1, max: 100 }),
    query('status').optional().isIn(['TODO', 'IN_PROGRESS', 'COMPLETED']),
    query('priority').optional().isIn(['LOW', 'MEDIUM', 'HIGH']),
  ],
  validate,
  taskController.getTasks
);

router.get('/:id', taskController.getTaskById);

router.put(
  '/:id',
  [
    body('status').optional().isIn(['TODO', 'IN_PROGRESS', 'COMPLETED']),
    body('priority').optional().isIn(['LOW', 'MEDIUM', 'HIGH']),
    body('deadline').optional().isISO8601(),
  ],
  validate,
  taskController.updateTask
);

router.patch(
  '/:id/status',
  [
    body('status').isIn(['TODO', 'IN_PROGRESS', 'COMPLETED']).withMessage('Invalid status'),
  ],
  validate,
  taskController.updateTaskStatus
);

router.delete('/:id', taskController.deleteTask);

module.exports = router;
