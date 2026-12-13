/** @format */

const { prisma } = require("../../config/database");
const {
  NotFoundError,
  ConflictError,
  ValidationError,
} = require("../../utils/errors.util");

/**
 * User Service
 * Handles all business logic related to User entity.
 */

const findAllUsers = async ({ page = 1, limit = 10, search = "" }) => {
  const skip = (page - 1) * limit;

  const where = {
    deleted_at: null,
    ...(search && {
      OR: [
        { username: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
      ],
    }),
  };

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip,
      take: limit,
      include: { role: true },
      orderBy: { created_at: "desc" },
    }),
    prisma.user.count({ where }),
  ]);

  return { users, total };
};

const findUserById = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id: String(id) },
    include: { role: true },
  });

  if (!user || user.deleted_at) {
    throw new NotFoundError("User");
  }

  return user;
};

const createUser = async (data) => {
  // 1. Resolve & validate role_id to prevent foreign key constraint violation
  if (!data.role_id) {
    const defaultRole = await prisma.role.findFirst({
      where: { is_active: true },
      orderBy: { created_at: "asc" },
    });

    if (!defaultRole) {
      throw new ValidationError(
        "Tidak ada role yang tersedia di database. Mohon jalankan seed database terlebih dahulu.",
      );
    }
    data.role_id = defaultRole.id;
  } else {
    // Check if role exists by id
    let role = await prisma.role.findUnique({
      where: { id: String(data.role_id) },
    });

    // Fallback: If not found by ID, maybe role code (e.g. 'ADMIN') or name was passed
    if (!role) {
      role = await prisma.role.findFirst({
        where: {
          OR: [
            { code: { equals: String(data.role_id), mode: "insensitive" } },
            { name: { equals: String(data.role_id), mode: "insensitive" } },
          ],
        },
      });
      if (role) {
        data.role_id = role.id;
      }
    }

    if (!role) {
      throw new ValidationError(
        `Role dengan ID/kode '${data.role_id}' tidak ditemukan di database. Pastikan role valid.`,
      );
    }
  }

  // 2. Check for duplicate username or email
  const existing = await prisma.user.findFirst({
    where: {
      OR: [{ email: data.email }, { username: data.username }],
    },
  });

  if (existing != null) {
    throw new ConflictError(
      "User dengan email atau username tersebut sudah ada",
    );
  }

  return prisma.user.create({
    data: {
      ...data,
      role_id: String(data.role_id),
    },
    include: { role: true },
  });
};

const updateUser = async (id, data) => {
  await findUserById(id);

  if (data.role_id) {
    let role = await prisma.role.findUnique({
      where: { id: String(data.role_id) },
    });

    if (!role) {
      role = await prisma.role.findFirst({
        where: {
          OR: [
            { code: { equals: String(data.role_id), mode: "insensitive" } },
            { name: { equals: String(data.role_id), mode: "insensitive" } },
          ],
        },
      });
      if (role) {
        data.role_id = role.id;
      }
    }

    if (!role) {
      throw new ValidationError(
        `Role dengan ID/kode '${data.role_id}' tidak ditemukan`,
      );
    }
    data.role_id = String(data.role_id);
  }

  return prisma.user.update({
    where: { id: String(id) },
    data,
    include: { role: true },
  });
};

const softDeleteUser = async (id) => {
  await findUserById(id);

  return prisma.user.update({
    where: { id: String(id) },
    data: { deleted_at: new Date() },
  });
};

module.exports = {
  findAllUsers,
  findUserById,
  createUser,
  updateUser,
  softDeleteUser,
};
