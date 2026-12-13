/** @format */

const taskService = require("../../services/task/task.service");
const { asyncHandler } = require("../../middleware/asyncHandler.middleware");
const { sendSuccess, sendPaginated } = require("../../utils/response.util");

const getTasks = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 20));
  const { tasks, total } = await taskService.findAllTasks({
    page,
    limit,
    search: req.query.search || "",
    followUpId: req.query.followUpId || null,
  });
  return sendPaginated(res, {
    data: tasks,
    total,
    page,
    limit,
    message: "Daftar task berhasil diambil",
  });
});

const getTaskById = asyncHandler(async (req, res) => {
  const task = await taskService.findTaskById(req.params.id);
  return sendSuccess(res, { data: task, message: "Detail task berhasil diambil" });
});

const createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.body);
  return sendSuccess(res, {
    data: task,
    message: "Task berhasil dibuat",
    statusCode: 201,
  });
});

const updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.body);
  return sendSuccess(res, { data: task, message: "Task berhasil diperbarui" });
});

const deleteTask = asyncHandler(async (req, res) => {
  await taskService.softDeleteTask(req.params.id);
  return sendSuccess(res, { message: "Task berhasil dihapus" });
});

module.exports = { getTasks, getTaskById, createTask, updateTask, deleteTask };
