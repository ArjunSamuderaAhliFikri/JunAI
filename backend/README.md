# 🚀 JunAI Backend API & Database Documentation

Dokumentasi inisialisasi database Prisma, arsitektur RESTful API yang terstruktur, dan sistem notifikasi real-time terintegrasi (Socket.IO + Cron Scheduler + Discord Bot).

---

## 🗄️ 1. Database & Prisma ORM

Skema database diterjemahkan langsung dari spesifikasi DBML di [initializationDatabase.db](file:///d:/Work/JunAI/backend/src/config/db/initializationDatabase.db) ke [schema.prisma](file:///d:/Work/JunAI/backend/prisma/schema.prisma).

### Entitas / Model:
1. **`Role`** (`roles`): Manajemen hak akses (`id`, `name`, `code`, `is_active`, `timestamps`)
2. **`User`** (`users`): Pengguna sistem (`username`, `email`, `password_hash`, `status`, `role_id`, dll)
3. **`MeetWise`** (`meetwise_documents`): Dokumen meeting/notulensi (`name_document`, `author_id`, `pdf_path`, `is_deleted`, dll)
4. **`DocumentHistory`** (`document_histories`): Riwayat versi dokumen meeting
5. **`Notification`** (`notifications`): Notifikasi user (`title`, `message`, `type`, `user_id`, `is_read`, dll)
6. **`Reminder`** (`reminders`): Pengingat rapat/aktivitas (`title`, `timeline_activity`, `type`, `user_id`)
7. **`FollowUp`** (`follow_ups`): Pekerjaan tindak lanjut dengan PIC, tenggat, prioritas, dan status
8. **`Task`** (`tasks`): Checklist task yang terhubung ke satu follow-up
9. **`ChatSubReminderHistory`** (`chat_sub_reminder_histories`): Sesi chat pengingat
10. **`ChatReminderHistoryDetail`** (`chat_reminder_history_details`): Isi pesan percakapan reminder

### Enums:
- `ReminderTypeName`: `KICK_OFF` ("Kick Off"), `DEADLINE` ("Deadline"), `FOLLOW_UP` ("Follow Up"), `CUSTOM` ("Custom")
- `NotificationTypeName`: `MEETING_REMINDER` ("Meeting Reminder"), `MEETING_STARTED` ("Meeting Started"), `MEETING_ENDED` ("Meeting Ended")
- `FollowUpPriorityName`: `HIGH`, `MEDIUM`, `LOW`
- `FollowUpStatusName`: `TODO`, `IN_PROGRESS`, `DONE`
- `StatusUserName`: `ACTIVE` ("Active"), `INACTIVE` ("Inactive"), `SUSPENDED` ("Suspended")

### Perintah Database:
```bash
# Push schema langsung ke database (tanpa file migration)
npm run prisma:push

# Generate migration baru
npm run prisma:migrate

# Terapkan migration yang sudah tersimpan ke database
npx prisma migrate deploy

# Jalankan seeder (membuat default role admin, user, dan sample reminder)
npm run prisma:seed

# Buka Prisma Studio GUI untuk melihat data
npm run prisma:studio
```

---

## 🧱 2. Arsitektur RESTful API

Struktur folder dibangun dengan arsitektur berlapis (Clean/Layered Architecture) yang rapi dan terisolasi:

```
backend/src/
├── config/
│   ├── database.js          # Prisma Client Singleton
│   ├── socket.js            # Socket.IO instance & connection handlers
│   ├── discord.js           # Discord.js bot client
│   └── multer.js            # File upload config
├── controllers/             # Layer penanganan request & response HTTP
│   ├── user/
│   ├── role/
│   ├── meetwise/
│   ├── reminder/
│   ├── followUp/
│   ├── task/
│   ├── notification/
│   ├── chat/
│   ├── gemini/
│   └── discord/
├── services/                # Layer Business Logic & Database Queries (Prisma)
│   ├── user/
│   ├── role/
│   ├── meetwise/
│   ├── reminder/
│   ├── followUp/
│   ├── task/
│   ├── notification/        # Notification service, dispatcher, scheduler, discord push
│   ├── chat/
│   └── discord/
├── routes/                  # Layer routing HTTP Express
│   ├── index.js             # Central aggregator router (/api/v1)
│   ├── user/
│   ├── role/
│   ├── meetwise/
│   ├── reminder/
│   ├── notification/
│   └── chat/
├── middleware/
│   ├── asyncHandler.middleware.js   # Wrapper async untuk menghindari repetitive try-catch
│   └── errorHandler.middleware.js   # Global error handler (Prisma error & AppError)
└── utils/
    ├── response.util.js     # Standardized JSON response (sendSuccess, sendPaginated, sendError)
    └── errors.util.js       # Custom operational errors (NotFoundError, ValidationError, etc.)
```

### Endpoints Utama (`/api/v1`):

#### 👥 Users (`/api/v1/users`)
- `GET /api/v1/users?page=1&limit=10&search=john` — List user dengan paginasi & search
- `GET /api/v1/users/:id` — Detail user
- `POST /api/v1/users` — Buat user baru
- `PUT /api/v1/users/:id` — Update user
- `DELETE /api/v1/users/:id` — Soft delete user

#### 🔑 Roles (`/api/v1/roles`)
- `GET /api/v1/roles` — List role
- `POST /api/v1/roles` — Buat role baru

#### 📄 MeetWise Documents (`/api/v1/documents`)
- `GET /api/v1/documents?page=1&limit=10` — List dokumen notulensi
- `GET /api/v1/documents/:id` — Detail dokumen beserta riwayat
- `GET /api/v1/documents/:id/pdf` — Unduh ulang PDF meeting yang tersimpan (memerlukan autentikasi)
- `POST /api/v1/documents` — Simpan dokumen baru

#### ⏰ Reminders (`/api/v1/reminders`)
- `GET /api/v1/reminders?userId=1` — List reminder user
- `POST /api/v1/reminders` — Buat reminder aktivitas

#### ✅ Follow-up & Tasks
Semua endpoint di bawah memerlukan autentikasi. Seluruh role yang sudah login dapat membaca, membuat, mengubah, dan menghapus data.

- `GET /api/v1/follow-ups?page=1&limit=20&search=...&status=TODO` — List follow-up beserta checklist task
- `GET /api/v1/follow-ups/:id` — Detail follow-up
- `POST /api/v1/follow-ups` — Buat follow-up
- `PUT /api/v1/follow-ups/:id` — Ubah judul, deskripsi, PIC, tenggat, prioritas, atau status
- `DELETE /api/v1/follow-ups/:id` — Soft-delete follow-up
- `GET /api/v1/tasks?followUpId=:id` — List task, dapat difilter berdasarkan follow-up
- `GET /api/v1/tasks/:id` — Detail task
- `POST /api/v1/tasks` — Buat task dengan `follow_up_id` dan `title`
- `PUT /api/v1/tasks/:id` — Ubah judul/deskripsi atau status selesai (`is_completed`)
- `DELETE /api/v1/tasks/:id` — Soft-delete task

Perubahan checklist task otomatis menyinkronkan status follow-up: semua task selesai menjadi `DONE`, sebagian selesai menjadi `IN_PROGRESS`, dan belum ada yang selesai menjadi `TODO`.

#### 🔔 Notifications (`/api/v1/notifications`)
- `GET /api/v1/notifications?userId=1&isRead=false` — List notifikasi
- `GET /api/v1/notifications/unread-count/:userId` — Jumlah notifikasi belum dibaca
- `POST /api/v1/notifications` — Buat & langsung dispatch notifikasi ke Socket.IO & Discord
- `PATCH /api/v1/notifications/:id/read` — Tandai satu notifikasi sudah dibaca
- `PATCH /api/v1/notifications/read-all` — Tandai semua notifikasi dibaca

#### 💬 Chat Histories (`/api/v1/chats`)
- `GET /api/v1/chats?userId=1` — List sesi riwayat chat
- `POST /api/v1/chats/:id/messages` — Tambah pesan dalam sesi chat

---

## 🎥 3. Rangkuman meeting Google Meet & Zoom

Google Meet dan Zoom memakai perekaman audio yang dimulai langsung oleh pengguna di browser. JunAI tidak bergantung pada Google Workspace Transcripts atau Zoom Cloud Recording: browser menangkap audio tab meeting, dan secara opsional mencampur mikrofon lokal. Audio dikirim ke backend untuk ditranskripsikan dengan Whisper; hanya teks transkrip yang dikirim ke Gemini. Hasil rangkuman dan transkrip disimpan ke MeetWise dan PDF.

Perekaman memerlukan HTTPS (atau localhost), browser yang mendukung `getDisplayMedia`/`MediaRecorder`, izin audio tab, serta izin mikrofon jika opsi mikrofon dipilih. Untuk Zoom, gunakan Zoom Web untuk hasil paling konsisten; audio aplikasi desktop bergantung pada browser dan sistem operasi. JunAI tidak menyimpan video layar. Beri tahu peserta dan dapatkan persetujuan sebelum merekam.

Link meeting dapat ditempel tanpa menghubungkan Google OAuth. OAuth Google hanya opsional untuk membuat ruang Meet baru lewat JunAI; pembuatan ruang tidak mengaktifkan transkripsi native.

### Konfigurasi

1. Aktifkan **Google Meet REST API** pada Google Cloud project dan buat OAuth Client ID jenis Web application.
2. Tambahkan URI callback berikut pada Authorized redirect URIs di Google Cloud, dan samakan nilainya dengan `GOOGLE_REDIRECT_URI`:
   `https://<backend-host>/api/v1/google-meet/auth/callback`
3. Isi environment backend:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `GOOGLE_REDIRECT_URI`
   - `FRONTEND_URL` (URL frontend untuk kembali setelah otorisasi)
   - `GOOGLE_TOKEN_ENCRYPTION_KEY` (kunci base64 32 byte; buat dengan `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"`)
   - `GEMINI_API_KEY` (dipakai untuk membuat rangkuman dari transkrip teks)
4. Jalankan `npx prisma migrate deploy` lalu `npm run prisma:generate` dari folder `backend`.
5. OAuth meminta scope `meetings.space.created` hanya untuk fitur opsional pembuatan ruang Meet melalui JunAI. Untuk memakai link yang sudah ada, pengguna tidak perlu menghubungkan Google.

### Endpoint

Semua endpoint memerlukan autentikasi JunAI kecuali callback OAuth.

- `POST /summarize-meeting` — menerima audio multipart pada field `audio` (maksimal 100 MB), menjalankan Whisper lalu Gemini, dan menyimpan transkrip, rangkuman, serta PDF ke MeetWise. File upload dan hasil konversi sementara Whisper dihapus setelah diproses.
- `GET /api/v1/google-meet/status` — status OAuth opsional untuk membuat ruang.
- `GET /api/v1/google-meet/sessions` — daftar 20 ruang terbaru milik pengguna.
- `POST /api/v1/google-meet/auth/url` — membuat URL otorisasi Google opsional.
- `GET /api/v1/google-meet/auth/callback` — callback OAuth.
- `POST /api/v1/google-meet/create` — membuat ruang Google Meet tanpa mengaktifkan auto-transcription. Body: `{"title":"Judul meeting"}`.

Di frontend, tempel atau buat link meeting, buka Meet/Zoom, lalu mulai **Capture Audio** dan pilih tab meeting dengan opsi berbagi audio aktif. Setelah meeting selesai, hentikan capture; transkripsi Whisper dan rangkuman Gemini berjalan otomatis. Dokumen berisi transkrip dan rangkuman dapat dibuka di MeetWise atau diunduh sebagai PDF.

Referensi resmi: [Meet API meeting spaces](https://developers.google.com/workspace/meet/api/guides/meeting-spaces), [OAuth scopes](https://developers.google.com/workspace/meet/api/guides/authenticate-authorize), dan [Screen Capture API](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Capture_API).

## 🔔 4. Cara Kerja Sistem Notifikasi

Alur kerja notifikasi diimplementasikan secara terpadu melalui **`dispatchNotification`**:

```mermaid
flowchart TD
    Trigger[Trigger Event: API Call / Scheduler / Gemini Summary] --> Dispatcher[Notification Dispatcher]
    Dispatcher --> DB[(Simpan ke Database via Prisma)]
    Dispatcher --> Socket[Real-Time Push via Socket.IO Room 'user_userId']
    Dispatcher --> Discord[Kirim Pesan ke Channel Discord Bot]
    Socket --> Frontend[Frontend Dashboard User]
    Discord --> DiscordChannel[Discord Server Text Channel]
```

1. **Penyimpanan Database**: Notifikasi otomatis tersimpan di tabel `notifications` dengan flag `is_read = false`.
2. **Real-Time via Socket.IO**:
   - Client frontend terhubung dan mengirim event `join` dengan `userId`.
   - Server memancarkan event `notification:new` langsung ke room user (`user_${userId}`).
   - Server juga memancarkan `notification:broadcast` untuk dashboard admin / global monitor.
3. **Pemberitahuan Eksternal Discord**:
   - Jika Discord bot aktif, notifikasi otomatis diposting ke text channel yang ditentukan (`DISCORD_NOTIFICATION_CHANNEL_ID` atau fallback channel).
4. **Otomatisasi Cron Scheduler (`node-cron`)**:
   - Berjalan di background setiap menit (`* * * * *`).
   - Mencari reminder di tabel `reminders` yang jatuh tempo pada rentang waktu saat ini.
   - Jika ada reminder yang waktunya tiba, langsung memanggil `dispatchNotification` secara otomatis.
5. **Integrasi Gemini AI Meeting Summarizer**:
   - Setelah AI selesai memproses audio meeting dan menghasilkan file PDF notulensi rapat, sistem otomatis memicu notifikasi `MEETING_ENDED` ke user terkait.
