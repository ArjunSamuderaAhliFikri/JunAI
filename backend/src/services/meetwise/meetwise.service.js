/** @format */

const { prisma } = require("../../config/database");
const { NotFoundError } = require("../../utils/errors.util");

/**
 * MeetWise Service
 * Handles all business logic related to MeetWise documents.
 */

const findAllDocuments = async ({ page = 1, limit = 10, search = "" }) => {
  const skip = (page - 1) * limit;

  const where = {
    is_deleted: false,
    ...(search && {
      name_document: { contains: search, mode: "insensitive" },
    }),
  };

  const [documents, total] = await Promise.all([
    prisma.meetWise.findMany({
      where,
      skip,
      take: limit,
      include: {
        author: {
          select: { id: true, username: true, email: true, profile_picture: true },
        },
        document_histories: {
          where: { is_deleted: false },
          orderBy: { created_at: "desc" },
          take: 1,
        },
      },
      orderBy: { created_at: "desc" },
    }),
    prisma.meetWise.count({ where }),
  ]);

  return { documents, total };
};

const findDocumentById = async (id) => {
  const document = await prisma.meetWise.findUnique({
    where: { id },
    include: {
      author: {
        select: { id: true, username: true, email: true, profile_picture: true },
      },
      document_histories: {
        where: { is_deleted: false },
        orderBy: { created_at: "desc" },
      },
    },
  });

  if (!document || document.is_deleted) {
    throw new NotFoundError("Document");
  }

  return {
    ...document,
    text: document.text || document.document_histories?.[0]?.text || null,
  };
};

const createDocument = async (data) => {
  let { text, author_id, name_document, ...rest } = data;

  // Resolve author_id if missing or invalid
  if (author_id) {
    const userExists = await prisma.user.findUnique({ where: { id: String(author_id) } });
    if (!userExists) author_id = null;
  }
  if (!author_id) {
    const defaultUser = await prisma.user.findFirst({ orderBy: { created_at: "asc" } });
    author_id = defaultUser?.id;
    if (!author_id) {
      throw new Error("No user found to assign as document author");
    }
  }

  const textContent = text
    ? typeof text === "object"
      ? JSON.stringify(text)
      : String(text)
    : null;

  return prisma.meetWise.create({
    data: {
      name_document: name_document || `Dokumen Meeting ${new Date().toLocaleDateString("id-ID")}`,
      author_id,
      ...rest,
      ...(textContent && {
        document_histories: {
          create: {
            text: textContent,
          },
        },
      }),
    },
    include: {
      author: {
        select: { id: true, username: true, email: true, profile_picture: true },
      },
      document_histories: {
        where: { is_deleted: false },
        orderBy: { created_at: "desc" },
      },
    },
  });
};

const updateDocument = async (id, data) => {
  await findDocumentById(id);

  return prisma.meetWise.update({
    where: { id },
    data,
  });
};

const softDeleteDocument = async (id) => {
  await findDocumentById(id);

  return prisma.meetWise.update({
    where: { id },
    data: {
      is_deleted: true,
      deleted_at: new Date(),
    },
  });
};

module.exports = {
  findAllDocuments,
  findDocumentById,
  createDocument,
  updateDocument,
  softDeleteDocument,
};
