import * as projectService from '../services/project.service.js';
import { successResponse } from '../utils/response.js';

export const getProjects = async (req, res) => {
  const { page, limit } = req.query;
  const projects = await projectService.findAllProjects(
    req.user.id,
    page,
    limit
  );
  return successResponse(res, projects, 'Proyectos obtenidos');
};

export const createProject = async (req, res) => {
  const project = await projectService.createProject(req.user.id, req.body);
  return successResponse(
    res,
    {
      id: project.id,
      name: project.name,
      description: project.description,
      status: project.status,
    },
    'Proyecto creado',
    201
  );
};

export const getProjectById = async (req, res) => {
  const project = await projectService.getProjectWithTasks(
    req.params.id,
    req.user.id
  );
  return successResponse(res, project, 'Proyecto obtenido');
};

export const updateProject = async (req, res) => {
  const project = await projectService.updateProject(
    req.params.id,
    req.user.id,
    req.body
  );
  return successResponse(
    res,
    {
      id: project.id,
      name: project.name,
      description: project.description,
      status: project.status,
    },
    'Proyecto actualizado'
  );
};

export const deleteProject = async (req, res) => {
  await projectService.deleteProject(req.params.id, req.user.id);
  return successResponse(res, null, 'Proyecto eliminado');
};
