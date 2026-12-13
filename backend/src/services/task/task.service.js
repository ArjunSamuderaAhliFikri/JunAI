/** @format */

const { prisma } = require("../../config/database");
const { NotFoundError, ValidationError } = require("../../utils/errors.util");

const taskInclude = {
  follow_up: {
    select: { id: true, title: true, is_deleted: true },
  },
};

const validateTaskTitle = (title) => {
  if (typeof title !== "string" || !title.trim()) {
    throw new ValidationError("Judul task wajib diisi");
  }
  if (title.trim().length > 255) {
    throw new ValidationError("Judul task maksimal 255 karakter");
  }
  return title.trim();
};

const validateDescription = (description) => {
  if (description === undefined) return undefined;
  if (description !== null && typeof description !== "string") {
    throw new ValidationError("Deskripsi task tidak valid");
  }
  const normalized = description?.trim() || null;
  if (normalized && normalized.length > 5000) {
    throw new ValidationError("Deskripsi task maksimal 5000 karakter");
  }
  return normalized;
};

const findAllTasks = async ({ page = 1, limit = 20, search = "", followUpId = null }) => {
  const skip = (page - 1) * limit;
  const normalizedSearch = String(search).trim();
  const where = {
    is_deleted: false,
    follow_up: { is: { is_deleted: false } },
    ...(followUpId && { follow_up_id: followUpId }),
    ...(normalizedSearch && {
      title: { contains: normalizedSearch, mode: "insensitive" },
    }),
  };
  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      skip,
      take: limit,
      include: taskInclude,
      orderBy: { created_at: "asc" },
    }),
    prisma.task.count({ where }),
  ]);
  return { tasks, total };
};

const findTaskById = async (id, client = prisma) => {
  const task = await client.task.findFirst({
    where: { id, is_deleted: false },
    include: taskInclude,
  });
  if (!task || task.follow_up.is_deleted) throw new NotFoundError("Task");
  return task;
};

const updateFollowUpStatusFromTasks = async (client, followUpId) => {
  const [total, completed] = await Promise.all([
    client.task.count({ where: { follow_up_id: followUpId, is_deleted: false } }),
    client.task.count({
      where: { follow_up_id: followUpId, is_deleted: false, is_completed: true },
    }),
  ]);

  if (total === 0) return;
  const status = completed === total ? "DONE" : completed > 0 ? "IN_PROGRESS" : "TODO";
  await client.followUp.update({ where: { id: followUpId }, data: { status } });
};

const createTask = async (data) => {
  if (typeof data.follow_up_id !== "string" || !data.follow_up_id) {
    throw new ValidationError("Follow-up wajib dipilih");
  }
  const title = validateTaskTitle(data.title);
  const description = validateDescription(data.description);
  const followUp = await prisma.followUp.findFirst({
    where: { id: data.follow_up_id, is_deleted: false },
    select: { id: true },
  });
  if (!followUp) throw new NotFoundError("Follow-up");

  return prisma.$transaction(async (transaction) => {
    const task = await transaction.task.create({
      data: {
        follow_up_id: followUp.id,
        title,
        ...(description !== undefined && { description }),
      },
      include: taskInclude,
    });
    await updateFollowUpStatusFromTasks(transaction, followUp.id);
    return task;
  });
};

const updateTask = async (id, data) => {
  const existing = await findTaskById(id);
  const updateData = {};
  if (Object.prototype.hasOwnProperty.call(data, "title")) {
    updateData.title = validateTaskTitle(data.title);
  }
  if (Object.prototype.hasOwnProperty.call(data, "description")) {
    updateData.description = validateDescription(data.description);
  }
  if (Object.prototype.hasOwnProperty.call(data, "is_completed")) {
    if (typeof data.is_completed !== "boolean") {
      throw new ValidationError("Status penyelesaian task tidak valid");
    }
    updateData.is_completed = data.is_completed;
  }
  if (Object.keys(updateData).length === 0) {
    throw new ValidationError("Tidak ada data task untuk diperbarui");
  }

  return prisma.$transaction(async (transaction) => {
    const task = await transaction.task.update({
      where: { id },
      data: updateData,
      include: taskInclude,
    });
    await updateFollowUpStatusFromTasks(transaction, existing.follow_up_id);
    return task;
  });
};

const softDeleteTask = async (id) => {
  const existing = await findTaskById(id);
  return prisma.$transaction(async (transaction) => {
    const task = await transaction.task.update({
      where: { id },
      data: { is_deleted: true, deleted_at: new Date() },
    });
    await updateFollowUpStatusFromTasks(transaction, existing.follow_up_id);
    return task;
  });
};

module.exports = {
  findAllTasks,
  findTaskById,
  createTask,
  updateTask,
  softDeleteTask,
};
