/** @format */

const followUpService = require("../../services/followUp/followUp.service");
const { asyncHandler } = require("../../middleware/asyncHandler.middleware");
const { sendSuccess, sendPaginated } = require("../../utils/response.util");

const getFollowUps = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 20));
  const { followUps, total } = await followUpService.findAllFollowUps({
    page,
    limit,
    search: req.query.search || "",
    status: req.query.status || null,
  });

  return sendPaginated(res, {
    data: followUps,
    total,
    page,
    limit,
    message: "Daftar follow-up berhasil diambil",
  });
});

const getFollowUpById = asyncHandler(async (req, res) => {
  const followUp = await followUpService.findFollowUpById(req.params.id);
  return sendSuccess(res, {
    data: followUp,
    message: "Detail follow-up berhasil diambil",
  });
});

const createFollowUp = asyncHandler(async (req, res) => {
  const followUp = await followUpService.createFollowUp({
    ...req.body,
    created_by_id: req.user.id,
  });
  return sendSuccess(res, {
    data: followUp,
    message: "Follow-up berhasil dibuat",
    statusCode: 201,
  });
});

const updateFollowUp = asyncHandler(async (req, res) => {
  const followUp = await followUpService.updateFollowUp(req.params.id, req.body);
  return sendSuccess(res, {
    data: followUp,
    message: "Follow-up berhasil diperbarui",
  });
});

const deleteFollowUp = asyncHandler(async (req, res) => {
  await followUpService.softDeleteFollowUp(req.params.id);
  return sendSuccess(res, { message: "Follow-up berhasil dihapus" });
});

module.exports = {
  getFollowUps,
  getFollowUpById,
  createFollowUp,
  updateFollowUp,
  deleteFollowUp,
};
