import * as projectRepository from '../repositories/project.repository.js';
import { AppError } from '../utils/AppError.js';

export const createProject = async (userId, data) => {
  return await projectRepository.create({
    ...data,
    userId,
  });
};

export const findAllProjects = async (userId, page = 1, limit = 10) => {
  return await projectRepository.findAllByUser(userId, page, limit);
};

export const getProjectWithTasks = async (id, userId) => {
  const project = await projectRepository.findByIdWithTasks(id, userId);
  if (!project) {
    throw new AppError('Proyecto no encontrado', 404);
  }
  return project;
};

export const updateProject = async (id, userId, data) => {
  const project = await projectRepository.findById(id, userId);
  if (!project) {
    throw new AppError('Proyecto no encontrado', 404);
  }
  return await projectRepository.update(project, data);
};

export const deleteProject = async (id, userId) => {
  const project = await projectRepository.findById(id, userId);
  if (!project) {
    throw new AppError('Proyecto no encontrado', 404);
  }
  await projectRepository.remove(project);
};
