import * as repository from '../repositories/task.repository.js';
import * as projectRepository from '../repositories/project.repository.js';
import { AppError } from '../utils/AppError.js';

const verifyProjectOwnership = async (projectId, userId) => {
  const project = await projectRepository.findById(projectId, userId);
  if (!project) {
    throw new AppError('Proyecto no encontrado', 404);
  }
  return project;
};

export const createTask = async (projectId, userId, data) => {
  await verifyProjectOwnership(projectId, userId);
  return await repository.create({
    title: data.title,
    description: data.description,
    projectId,
  });
};

export const findAllTasks = async (projectId, userId, page = 1, limit = 10) => {
  await verifyProjectOwnership(projectId, userId);
  return await repository.findAndCountAllByProject(projectId, page, limit);
};

/*export const getTask = async (id, userId) => {
  const task = await repository.findById(id, userId);

  if (!task) {
    throw new AppError('Tarea no encontrada', 404);
  }

  return task;
};*/

export const updateTask = async (projectId, userId, taskId, data) => {
  await verifyProjectOwnership(projectId, userId);
  const task = await repository.findByIdAndProject(taskId, projectId);
  if (!task) {
    throw new AppError('Tarea no encontrada en este proyecto', 404);
  }
  return await repository.update(task, data);
};

export const deleteTask = async (projectId, userId, taskId) => {
  await verifyProjectOwnership(projectId, userId);
  const task = await repository.findByIdAndProject(taskId, projectId);
  if (!task) {
    throw new AppError('Tarea no encontrada en este proyecto', 404);
  }
  await repository.remove(task);
};

export const completeTask = async (projectId, userId, taskId) => {
  await verifyProjectOwnership(projectId, userId);
  const task = await repository.findByIdAndProject(taskId, projectId);
  if (!task) {
    throw new AppError('Tarea no encontrada en este proyecto', 404);
  }
  return await repository.update(task, {
    completed: true,
  });
};
