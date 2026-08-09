import * as taskService from '../services/task.service.js';
import { successResponse } from '../utils/response.js';

export const getAllTasks = async (req, res) => {
  const { page, limit } = req.query;
  const tasksData = await taskService.findAllTasks(
    req.params.projectId,
    req.user.id,
    page,
    limit
  );
  return successResponse(res, tasksData, 'Tareas obtenidas');
};

export const createTask = async (req, res) => {
  const { projectId } = req.params;
  const task = await taskService.createTask(projectId, req.user.id, req.body);
  return successResponse(res, task, 'Tarea creada', 201);
};

export const getTask = async (req, res) => {
  const task = await taskService.getTask(req.params.id, req.user.id);

  return successResponse(res, task, 'Tarea obtenida');
};

export const updateTask = async (req, res) => {
  const { id, title, description } = req.body;
  const updateData = {};

  if (title !== undefined) updateData.title = title;
  if (description !== undefined) updateData.description = description;

  const task = await taskService.updateTask(
    req.params.projectId,
    req.user.id,
    id,
    updateData
  );
  return successResponse(
    res,
    {
      id: task.id,
      title: task.title,
      description: task.description,
      completed: task.completed,
    },
    'Tarea actualizada'
  );
};

export const deleteTask = async (req, res) => {
  const { id } = req.body;
  await taskService.deleteTask(req.params.projectId, req.user.id, id);
  return successResponse(res, null, 'Tarea eliminada');
};

export const completeTask = async (req, res) => {
  const { id } = req.body;
  const task = await taskService.completeTask(
    req.params.projectId,
    req.user.id,
    id
  );
  return successResponse(
    res,
    {
      id: task.id,
      title: task.title,
      description: task.description,
      completed: task.completed,
    },
    'Tarea completada'
  );
};
