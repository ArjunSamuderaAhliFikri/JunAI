/** @format */

const { prisma } = require("../../config/database");
const { NotFoundError, ValidationError } = require("../../utils/errors.util");

const priorities = new Set(["HIGH", "MEDIUM", "LOW"]);
const statuses = new Set(["TODO", "IN_PROGRESS", "DONE"]);
const followUpInclude = {
  assignee: {
    select: { id: true, username: true, email: true, profile_picture: true },
  },
  created_by: {
    select: { id: true, username: true, email: true },
  },
  tasks: {
    where: { is_deleted: false },
    orderBy: { created_at: "asc" },
  },
};

const has = (data, key) => Object.prototype.hasOwnProperty.call(data, key);

const validateText = (value, label, { required = false, max = 255 } = {}) => {
  if (typeof value !== "string") {
    if (required) throw new ValidationError(`${label} wajib diisi`);
    return null;
  }
  const normalized = value.trim();
  if (required && !normalized) throw new ValidationError(`${label} wajib diisi`);
  if (normalized.length > max) {
    throw new ValidationError(`${label} maksimal ${max} karakter`);
  }
  return normalized || null;
};

const normalizeDate = (value) => {
  if (value === undefined || value === null || value === "") return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new ValidationError("Tanggal tenggat tidak valid");
  }
  return date;
};

const buildFollowUpData = async (data, { partial = false } = {}) => {
  const result = {};
  const fields = ["title", "meeting_title", "description", "priority", "status", "due_date", "assignee_id"];

  for (const field of fields) {
    if (partial && !has(data, field)) continue;
    if (!partial && !has(data, field) && ["title"].includes(field)) {
      throw new ValidationError("Judul follow-up wajib diisi");
    }

    if (field === "title") {
      result.title = validateText(data[field], "Judul follow-up", { required: true });
    } else if (field === "meeting_title") {
      result.meeting_title = validateText(data[field], "Judul meeting");
    } else if (field === "description") {
      result.description = validateText(data[field], "Deskripsi", { max: 5000 });
    } else if (field === "priority") {
      const priority = data[field] ?? "MEDIUM";
      if (!priorities.has(priority)) throw new ValidationError("Prioritas tidak valid");
      result.priority = priority;
    } else if (field === "status") {
      const status = data[field] ?? "TODO";
      if (!statuses.has(status)) throw new ValidationError("Status follow-up tidak valid");
      result.status = status;
    } else if (field === "due_date") {
      result.due_date = normalizeDate(data[field]);
    } else if (field === "assignee_id") {
      const assigneeId = data[field] || null;
      if (assigneeId !== null && typeof assigneeId !== "string") {
        throw new ValidationError("PIC tidak valid");
      }
      if (assigneeId) {
        const user = await prisma.user.findFirst({
          where: { id: assigneeId, deleted_at: null },
          select: { id: true },
        });
        if (!user) throw new ValidationError("PIC tidak ditemukan");
      }
      result.assignee_id = assigneeId;
    }
  }
  return result;
};

const findAllFollowUps = async ({ page = 1, limit = 20, search = "", status = null }) => {
  if (status && !statuses.has(status)) throw new ValidationError("Status follow-up tidak valid");
  const skip = (page - 1) * limit;
  const normalizedSearch = String(search).trim();
  const where = {
    is_deleted: false,
    ...(status && { status }),
    ...(normalizedSearch && {
      OR: [
        { title: { contains: normalizedSearch, mode: "insensitive" } },
        { meeting_title: { contains: normalizedSearch, mode: "insensitive" } },
        { description: { contains: normalizedSearch, mode: "insensitive" } },
        { assignee: { is: { username: { contains: normalizedSearch, mode: "insensitive" } } } },
      ],
    }),
  };

  const [followUps, total] = await Promise.all([
    prisma.followUp.findMany({
      where,
      skip,
      take: limit,
      include: followUpInclude,
      orderBy: [{ due_date: "asc" }, { created_at: "desc" }],
    }),
    prisma.followUp.count({ where }),
  ]);
  return { followUps, total };
};

const findFollowUpById = async (id) => {
  const followUp = await prisma.followUp.findFirst({
    where: { id, is_deleted: false },
    include: followUpInclude,
  });
  if (!followUp) throw new NotFoundError("Follow-up");
  return followUp;
};

const createFollowUp = async (data) => {
  if (!data.created_by_id) throw new ValidationError("Pengguna pembuat tidak valid");
  const createData = await buildFollowUpData(data);
  createData.created_by_id = data.created_by_id;
  return prisma.followUp.create({
    data: createData,
    include: followUpInclude,
  });
};

const updateFollowUp = async (id, data) => {
  await findFollowUpById(id);
  const updateData = await buildFollowUpData(data, { partial: true });
  if (Object.keys(updateData).length === 0) {
    throw new ValidationError("Tidak ada data follow-up untuk diperbarui");
  }
  return prisma.followUp.update({
    where: { id },
    data: updateData,
    include: followUpInclude,
  });
};

const softDeleteFollowUp = async (id) => {
  await findFollowUpById(id);
  return prisma.followUp.update({
    where: { id },
    data: { is_deleted: true, deleted_at: new Date() },
  });
};

module.exports = {
  findAllFollowUps,
  findFollowUpById,
  createFollowUp,
  updateFollowUp,
  softDeleteFollowUp,
};
