import Task from '../entities/task.entity.js';

export const create = async (data) => {
  const task = await Task.create(data);
  return {
    id: task.id,
    title: task.title,
    description: task.description,
    completed: task.completed,
    projectId: task.projectId,
  };
};

export const findAndCountAllByProject = async (
  projectId,
  page = 1,
  limit = 10
) => {
  const parsedPage = parseInt(page, 10);
  const parsedLimit = parseInt(limit, 10);
  const offset = (parsedPage - 1) * parsedLimit;

  const { count, rows } = await Task.findAndCountAll({
    where: { projectId },
    attributes: ['id', 'title', 'description', 'completed'],
    limit: parsedLimit,
    offset,
    order: [['createdAt', 'DESC']],
  });

  return {
    items: rows,
    pagination: {
      page: parsedPage,
      limit: parsedLimit,
      totalItems: count,
      totalPages: Math.ceil(count / parsedLimit),
    },
  };
};

export const findByIdAndProject = async (id, projectId) => {
  return await Task.findOne({
    where: { id, projectId },
  });
};

export const update = async (task, data) => {
  return await task.update(data);
};

export const remove = async (task) => {
  return await task.destroy();
};
