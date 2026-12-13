/** @format */

const { prisma } = require("../../config/database");
const { NotFoundError } = require("../../utils/errors.util");
const fs = require("fs/promises");
const path = require("path");

const meetingSessionsPath = path.resolve(
  __dirname,
  "../../../uploads/meetings/sessions",
);
const storedPdfNamePattern =
  /^Rangkuman_Rapat_\d{4}-\d{2}-\d{2}(?:_\d{13})?\.pdf$/i;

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
  let { text, author_id, name_document } = data;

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
    data: Object.fromEntries(
      Object.entries(data).filter(([field]) => field !== "pdf_path"),
    ),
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

const updateDocumentPdfPath = async (id, pdfPath) => {
  await findDocumentById(id);
  return prisma.meetWise.update({
    where: { id },
    data: { pdf_path: pdfPath },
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

const isPdfFile = async (filePath) => {
  try {
    return (await fs.lstat(filePath)).isFile();
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") return false;
    throw error;
  }
};

const resolveStoredPdfPath = async (pdfPath) => {
  if (typeof pdfPath !== "string") return null;
  const segments = pdfPath.split(/[\\/]+/);
  if (
    segments.length !== 2 ||
    !/^session_[a-zA-Z0-9_-]+$/.test(segments[0]) ||
    !storedPdfNamePattern.test(segments[1])
  ) {
    return null;
  }

  const resolvedPath = path.resolve(meetingSessionsPath, segments[0], segments[1]);
  try {
    const directoryStat = await fs.lstat(path.join(meetingSessionsPath, segments[0]));
    if (!directoryStat.isDirectory()) return null;
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") return null;
    throw error;
  }
  return (await isPdfFile(resolvedPath)) ? resolvedPath : null;
};

const findLegacyPdfPath = async (document) => {
  const documentTime = new Date(document.created_at).getTime();
  const sessionDirectories = await fs.readdir(meetingSessionsPath, {
    withFileTypes: true,
  }).catch((error) => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  const candidates = [];

  for (const directory of sessionDirectories) {
    if (
      !directory.isDirectory() ||
      !/^session_[a-zA-Z0-9_-]+$/.test(directory.name)
    ) {
      continue;
    }

    const directoryPath = path.join(meetingSessionsPath, directory.name);
    const entries = await fs.readdir(directoryPath, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile() || !storedPdfNamePattern.test(entry.name)) continue;
      const timestampMatch = entry.name.match(/_(\d{13})\.pdf$/i);
      const filePath = path.join(directoryPath, entry.name);
      const fileTime = timestampMatch
        ? Number(timestampMatch[1])
        : (await fs.stat(filePath)).mtimeMs;
      const tolerance = timestampMatch ? 10_000 : 120_000;
      if (Math.abs(fileTime - documentTime) <= tolerance) {
        candidates.push({ filePath, fileTime, tolerance });
      }
    }
  }

  if (candidates.length === 0) return null;

  const minTime = Math.min(...candidates.map((candidate) => candidate.fileTime));
  const maxTime = Math.max(...candidates.map((candidate) => candidate.fileTime));
  const nearbyDocuments = await prisma.meetWise.findMany({
    where: {
      created_at: {
        gte: new Date(minTime - 120_000),
        lte: new Date(maxTime + 120_000),
      },
    },
    select: { id: true, created_at: true },
  });

  const matches = candidates.filter((candidate) => {
    const rankedDocuments = nearbyDocuments
      .map((item) => ({
        id: item.id,
        difference: Math.abs(
          new Date(item.created_at).getTime() - candidate.fileTime,
        ),
      }))
      .filter((item) => item.difference <= candidate.tolerance)
      .sort((left, right) => left.difference - right.difference);
    return (
      rankedDocuments[0]?.id === document.id &&
      rankedDocuments[0]?.difference !== rankedDocuments[1]?.difference
    );
  });

  matches.sort(
    (left, right) =>
      Math.abs(left.fileTime - documentTime) -
      Math.abs(right.fileTime - documentTime),
  );
  if (
    !matches[0] ||
    (matches[1] &&
      Math.abs(matches[0].fileTime - documentTime) ===
        Math.abs(matches[1].fileTime - documentTime))
  ) {
    return null;
  }
  return matches[0].filePath;
};

const findDocumentPdfPath = async (id) => {
  const document = await prisma.meetWise.findFirst({
    where: { id, is_deleted: false },
    select: { id: true, created_at: true, pdf_path: true },
  });
  if (!document) throw new NotFoundError("Document");

  const storedPath = await resolveStoredPdfPath(document.pdf_path);
  const pdfPath = storedPath || (await findLegacyPdfPath(document));
  if (!pdfPath) throw new NotFoundError("File PDF untuk dokumen");
  return pdfPath;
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
  updateDocumentPdfPath,
  findDocumentPdfPath,
  softDeleteDocument,
};
