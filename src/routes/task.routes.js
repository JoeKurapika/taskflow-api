import { Router } from 'express';

import * as taskController from '../controllers/task.controller.js';
import {
  createTaskValidator,
  updateTaskValidator,
} from '../validators/task.validator.js';
import { validate } from '../middlewares/validation.middleware.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();
router.use(authenticate);

/**
 * @swagger
 * /tasks/{projectId}:
 *   get:
 *     tags:
 *       - Tasks
 *     summary: Obtener Tareas (con paginación)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Lista paginada de tareas
 */
router.get('/:projectId', taskController.getAllTasks);

/**
 * @swagger
 * /tasks/{projectId}:
 *   post:
 *     tags:
 *       - Tasks
 *     summary: Crear Tarea
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tarea creada
 */
router.post(
  '/:projectId',
  createTaskValidator,
  validate,
  taskController.createTask
);

/**
 * @swagger
 * /tasks/{projectId}:
 *   patch:
 *     tags:
 *       - Tasks
 *     summary: Actualizar Tarea
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *             properties:
 *               id:
 *                 type: string
 *                 format: uuid
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Tarea actualizada
 */
router.patch(
  '/:projectId',
  updateTaskValidator,
  validate,
  taskController.updateTask
);

/**
 * @swagger
 * /tasks/{projectId}:
 *   delete:
 *     tags:
 *       - Tasks
 *     summary: Eliminar Tarea
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *             properties:
 *               id:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       200:
 *         description: Tarea eliminada
 */
router.delete('/:projectId', taskController.deleteTask);

/**
 * @swagger
 * /tasks/{projectId}/complete:
 *   patch:
 *     tags:
 *       - Tasks
 *     summary: Completar Tarea
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *             properties:
 *               id:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       200:
 *         description: Tarea completada
 */
router.patch('/:projectId/complete', taskController.completeTask);

export default router;
