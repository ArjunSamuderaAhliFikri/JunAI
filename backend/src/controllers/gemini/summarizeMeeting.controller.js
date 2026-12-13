/** @format */

const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");

const meetwiseService = require("../../services/meetwise/meetwise.service");
const {
  summarizeMeetingAudio,
  summarizeMeetingTranscript,
} = require("../../services/gemini/summarize.service");
const {
  dispatchNotification,
} = require("../../services/notification/notificationDispatcher.service");

const escapeHtml = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );

const summarizeMeetingController = async (req, res) => {
  let data = null;
  let rawText = "";
  let modelUsed = null;

  try {
    const rawSessionId = String(
      req.body.sessionId || req.body.sessionID || "default_session",
    );
    const sessionFolder = (
      rawSessionId.startsWith("session_")
        ? rawSessionId
        : `session_${rawSessionId}`
    ).replace(/[^a-zA-Z0-9_-]/g, "");

    const sessionsDir = path.resolve(
      __dirname,
      "../../../uploads/meetings/sessions",
    );
    const sessionPath = path.join(sessionsDir, sessionFolder);
    const sessionWavPath = path.join(sessionPath, "meeting.wav");
    const meetTranscript =
      typeof req.meetingTranscriptText === "string"
        ? req.meetingTranscriptText
        : null;
    const filePath = meetTranscript
      ? null
      : req.file?.path
        ? path.resolve(req.file.path)
        : sessionWavPath;

    if (!meetTranscript && !fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        code: "AUDIO_NOT_FOUND",
        message: `File audio meeting tidak ditemukan di ${filePath}. Pastikan rekaman sudah dihentikan dan file WAV tersedia.`,
      });
    }

    fs.mkdirSync(sessionPath, { recursive: true });

    const summary = meetTranscript
      ? await summarizeMeetingTranscript({
          transcriptionText: meetTranscript,
          titleHint: req.body.title || req.body.meetingTitle || "",
        })
      : await summarizeMeetingAudio({
          audioPath: filePath,
          titleHint: req.body.title || req.body.meetingTitle || "",
        });

    data = summary.data;
    rawText = summary.rawText;
    modelUsed = summary.model;

    const docTitle =
      data.title ||
      req.body.title ||
      req.body.meetingTitle ||
      `Notulensi Rapat ${new Date().toLocaleDateString("id-ID")}`;

    const transcriptSection = summary.transcriptionText
      ? `
      <div class="section">
        <div class="section-title">Transkrip Lengkap</div>
        <pre class="transcript">${escapeHtml(summary.transcriptionText)}</pre>
      </div>
      `
      : "";
    const htmlContent = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          color: #334155;
          background-color: #ffffff;
          line-height: 1.6;
          -webkit-print-color-adjust: exact;
          padding: 40px;
        }

        /* Header / Masthead */
        .header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 20px;
          margin-bottom: 24px;
        }

        .header-title h1 {
          font-size: 22px;
          font-weight: 700;
          color: #0f172a;
          letter-spacing: -0.5px;
        }

        .header-title p {
          font-size: 13px;
          color: #64748b;
          margin-top: 4px;
        }

        .badge {
          background-color: #e0e7ff;
          color: #3730a3;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Section Title */
        .section-title {
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .section-title::before {
          content: '';
          display: inline-block;
          width: 4px;
          height: 16px;
          background-color: #4f46e5;
          border-radius: 2px;
        }

        .section {
          margin-bottom: 28px;
        }

        .transcript {
          white-space: pre-wrap;
          overflow-wrap: anywhere;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 14px;
          font: 11px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace;
        }

        /* Executive Summary Box */
        .summary-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-left: 4px solid #4f46e5;
          border-radius: 8px;
          padding: 18px;
          font-size: 13.5px;
          color: #334155;
        }

        /* Key Points Grid */
        .cards-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .point-card {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 14px;
          box-shadow: 0 1px 2px rgba(0,0,0,0.03);
        }

        .point-card h4 {
          font-size: 13px;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 6px;
        }

        .point-card p {
          font-size: 12.5px;
          color: #64748b;
        }

        /* Table Styling */
        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
          margin-top: 8px;
        }

        th {
          background-color: #f1f5f9;
          color: #475569;
          font-weight: 600;
          text-align: left;
          padding: 10px 14px;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid #cbd5e1;
        }

        td {
          padding: 12px 14px;
          border-bottom: 1px solid #e2e8f0;
          color: #334155;
        }

        tr:nth-child(even) {
          background-color: #f8fafc;
        }

        .status-badge {
          display: inline-block;
          padding: 3px 10px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 600;
        }

        .status-in-progress { background-color: #fef3c7; color: #92400e; }
        .status-to-do { background-color: #f1f5f9; color: #475569; }
        .status-done { background-color: #dcfce7; color: #166534; }

        /* Footer */
        .footer {
          margin-top: 40px;
          padding-top: 16px;
          border-top: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          color: #94a3b8;
        }
      </style>
    </head>
    <body>

      <!-- Header -->
      <div class="header">
        <div class="header-title">
          <h1>${escapeHtml(data.title || "Notulensi & Rangkuman Rapat")}</h1>
          <p>Tanggal: ${escapeHtml(data.date || "September 2026")} | AI Generated Executive Summary</p>
        </div>
        <span class="badge">CONFIDENTIAL</span>
      </div>

      <!-- Ringkasan Eksekutif -->
      <div class="section">
        <div class="section-title">Ringkasan Eksekutif</div>
        <div class="summary-card">
          <p>${escapeHtml(data.summary)}</p>
        </div>
      </div>

      <!-- Poin-Poin Utama -->
      <div class="section">
        <div class="section-title">Poin Utama Diskusi</div>
        <div class="cards-grid">
          ${
            data.keyPoints
              ?.map(
                (item) => `
            <div class="point-card">
              <h4>${escapeHtml(item.topic)}</h4>
              <p>${escapeHtml(item.description)}</p>
            </div>
          `,
              )
              .join("") || ""
          }
        </div>
      </div>

      <!-- Tabel Action Items -->
      <div class="section">
        <div class="section-title">Tindak Lanjut & Action Items</div>
        <table>
          <thead>
            <tr>
              <th>Tugas / Langkah</th>
              <th>PIC</th>
              <th>Tenggat Waktu</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${
              data.actionItems
                ?.map(
                  (item) => `
              <tr>
                <td><strong>${escapeHtml(item.task)}</strong></td>
                <td>${escapeHtml(item.assignee)}</td>
                <td>${escapeHtml(item.deadline)}</td>
                <td>
                  <span class="status-badge status-${(item.status || "to-do").toLowerCase().replace(/\s+/g, "-")}">
                    ${escapeHtml(item.status)}
                  </span>
                </td>
              </tr>
            `,
                )
                .join("") || ""
            }
          </tbody>
        </table>
      </div>

      ${transcriptSection}

      <!-- Footer -->
      <div class="footer">
        <span>Diproses secara otomatis oleh Gemini AI</span>
        <span>Dokumen Internal</span>
      </div>

    </body>
    </html>
    `;

    console.log("Data : ", data);

    let fullFilePath = null;
    const filename = `Rangkuman_Rapat_${new Date().toISOString().split("T")[0]}_${Date.now()}.pdf`;
    const outputFolder = path.resolve(
      __dirname,
      "../../../uploads/meetings/sessions",
      sessionFolder,
    );

    try {
      const browser = await puppeteer.launch({
        headless: "new",
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      });
      const page = await browser.newPage();
      await page.setContent(htmlContent, { waitUntil: "networkidle0" });
      const pdfBuffer = await page.pdf({
        format: "A4",
        printBackground: true,
        margin: { top: "20px", right: "20px", bottom: "20px", left: "20px" },
      });
      await browser.close();

      if (!fs.existsSync(outputFolder)) {
        fs.mkdirSync(outputFolder, { recursive: true });
      }
      fullFilePath = path.join(outputFolder, filename);
      fs.writeFileSync(fullFilePath, pdfBuffer);
      console.log(`PDF berhasil disimpan di: ${fullFilePath}`);
    } catch (pdfErr) {
      console.warn("⚠️ [Puppeteer] PDF generation notice:", pdfErr.message);
      if (req.requireMeetingPdf) throw pdfErr;
    }

    const formattedSummary = [
      data.title,
      `Tanggal: ${data.date}`,
      "",
      data.summary,
      "",
      "Poin utama:",
      ...data.keyPoints.map(
        (item) => `- ${item.topic}: ${item.description}`,
      ),
      "",
      "Tindak lanjut:",
      ...data.actionItems.map(
        (item) =>
          `- ${item.task} | PIC: ${item.assignee} | Tenggat: ${item.deadline} | Status: ${item.status}`,
      ),
    ].join("\n");
    const documentText = summary.transcriptionText
      ? `${formattedSummary}\n\nTranskrip lengkap:\n${summary.transcriptionText}`
      : rawText;
    let createdDocument = await meetwiseService.createDocument({
      name_document: docTitle,
      author_id: req.user.id,
      text: documentText,
    });
    console.log(
      `📄 Document successfully created & saved to database: ${createdDocument.id} (model: ${modelUsed})`,
    );

    if (fullFilePath) {
      createdDocument = await meetwiseService.updateDocumentPdfPath(
        createdDocument.id,
        path.posix.join(sessionFolder, filename),
      );
    }

    // Dispatch real-time notification & Discord alert
    const targetUserId = String(req.user.id);
    if (targetUserId) {
      dispatchNotification({
        title: `Meeting Selesai: ${data.title || "Notulensi Rapat"}`,
        message: `Rangkuman eksekutif dan dokumen meeting berhasil diproses.`,
        type: "MEETING_ENDED",
        userId: targetUserId,
        sendDiscord: true,
      }).catch((err) => {
        console.warn("⚠️ Notification dispatch warning:", err.message);
      });
    }

    // Return direct download if explicitly requested or Accept header is application/pdf
    if (
      (req.query.download === "true" ||
        req.headers["accept"] === "application/pdf") &&
      fullFilePath &&
      fs.existsSync(fullFilePath)
    ) {
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${filename}"`,
      );
      return res.download(fullFilePath, filename);
    }

    return res.status(200).json({
      success: true,
      message: "Rangkuman meeting berhasil dibuat dan disimpan ke dokumen",
      document: createdDocument,
      data: data,
      output_text: rawText,
      transcriptionText: summary.transcriptionText,
      model: modelUsed,
      filePath: fullFilePath
        ? `uploads/meetings/sessions/${sessionFolder}/${filename}`
        : null,
      downloadUrl: fullFilePath
        ? `/api/v1/documents/${createdDocument.id}/pdf`
        : null,
    });
  } catch (error) {
    console.error("Error during meeting summarization:", error);

    const statusCode = Number(error.statusCode) || 500;
    return res.status(statusCode).json({
      success: false,
      code: error.code || "SUMMARIZE_FAILED",
      message:
        error.userMessage ||
        "Gagal membuat rangkuman meeting dari audio. Silakan coba lagi.",
      ...(process.env.NODE_ENV !== "production"
        ? { detail: error.message }
        : {}),
    });
  } finally {
    if (req.file?.path) {
      try {
        await fs.promises.unlink(req.file.path);
      } catch (cleanupError) {
        if (cleanupError.code !== "ENOENT") {
          console.error("Failed to remove uploaded meeting audio:", cleanupError);
        }
      }
    }
  }
};

module.exports = { summarizeMeetingController };
