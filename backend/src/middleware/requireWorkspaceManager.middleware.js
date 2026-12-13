const { prisma } = require("../config/database");
const { sendError } = require("../utils/response.util");

const requireWorkspaceManager = async (req, res, next) => {
  try {
    const roleId = req.user?.role;
    const role = roleId
      ? await prisma.role.findUnique({
          where: { id: String(roleId) },
          select: { name: true },
        })
      : null;
    const roleName = role?.name?.trim().toLowerCase().replace(/\s+/g, " ");
    const allowedRoles = [
      "super admin",
      "admin",
      "project manager",
      "admin / project manager",
    ];

    if (!roleName || !allowedRoles.includes(roleName)) {
      return sendError(res, {
        message: "Role Anda tidak diizinkan melakukan aksi ini.",
        statusCode: 403,
      });
    }

    return next();
  } catch (error) {
    return next(error);
  }
};

module.exports = { requireWorkspaceManager };
