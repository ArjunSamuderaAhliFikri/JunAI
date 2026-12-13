const bcrypt = require("bcryptjs");
const { prisma } = require("../../config/database");
const {
  ValidationError,
  ConflictError,
  UnauthorizedError,
} = require("../../utils/errors.util");

const handleLogin = async (data) => {
  const { username, password } = data;

  if (!username || !password) {
    throw new ValidationError("Username dan password wajib diisi!");
  }

  const user = await prisma.user.findFirst({
    where: {
      username,
      deleted_at: null,
    },
  });

  if (!user) {
    throw new UnauthorizedError("Username atau password salah!");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);
  if (!isPasswordValid) {
    throw new UnauthorizedError("Username atau password salah!");
  }

  if (user.status !== "ACTIVE") {
    throw new UnauthorizedError("Akun tidak aktif!");
  }

  const { password_hash, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

const handleRegister = async (data) => {
  const {
    username,
    email,
    password,
    password_hash,
    phone_number,
    address,
    role_id = "9c3ae501-5432-4a0e-91c9-bbfe4290df2f",
    status = "ACTIVE",
  } = data;

  const rawPassword = password || password_hash;
  if (!username || !email || !rawPassword) {
    throw new ValidationError("Username, email, dan password wajib diisi!");
  }

  const duplicateConditions = [{ username }, { email }];
  if (phone_number) {
    duplicateConditions.push({ phone_number });
  }

  const isAlreadyUser = await prisma.user.findFirst({
    where: {
      OR: duplicateConditions,
    },
  });

  if (isAlreadyUser) {
    throw new ConflictError("User sudah terdaftar!");
  }

  const hashedPassword = await bcrypt.hash(rawPassword, 10);

  const createdUser = await prisma.user.create({
    data: {
      username,
      email,
      password_hash: hashedPassword,
      phone_number,
      address,
      role_id,
      status,
    },
  });

  const { password_hash: _, ...userWithoutPassword } = createdUser;
  return userWithoutPassword;
};

module.exports = { handleLogin, handleRegister };
