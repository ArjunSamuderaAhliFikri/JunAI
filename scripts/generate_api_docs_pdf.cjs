const fs = require("fs");
const path = require("path");
const puppeteer = require("../backend/node_modules/puppeteer");

async function generatePdf() {
  console.log("🚀 Generating API Architecture Documentation PDF...");

  const htmlContent = `
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Panduan & Dokumentasi Arsitektur API Services Frontend - JunAI</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

    @page {
      size: A4;
      margin: 20mm 15mm 20mm 15mm;
      @bottom-right {
        content: counter(page);
      }
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #1e293b;
      line-height: 1.6;
      font-size: 10pt;
      background: #ffffff;
    }

    .cover-page {
      page-break-after: always;
      height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 40px 20px 20px 20px;
      border-left: 6px solid #2563eb;
    }

    .cover-badge {
      display: inline-block;
      background: #eff6ff;
      color: #1d4ed8;
      font-weight: 700;
      font-size: 9pt;
      letter-spacing: 1px;
      text-transform: uppercase;
      padding: 6px 14px;
      border-radius: 9999px;
      border: 1px solid #bfdbfe;
      margin-bottom: 24px;
    }

    .cover-title {
      font-size: 28pt;
      font-weight: 800;
      line-height: 1.15;
      color: #0f172a;
      margin-bottom: 16px;
    }

    .cover-subtitle {
      font-size: 13pt;
      font-weight: 400;
      color: #475569;
      line-height: 1.5;
      max-width: 650px;
    }

    .cover-meta {
      border-top: 1px solid #e2e8f0;
      padding-top: 24px;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      font-size: 9pt;
      color: #64748b;
    }

    .cover-meta strong {
      color: #0f172a;
      display: block;
      font-size: 10pt;
      margin-bottom: 2px;
    }

    .page-break {
      page-break-after: always;
    }

    h1, h2, h3, h4 {
      color: #0f172a;
      font-weight: 700;
      line-height: 1.3;
    }

    h1 {
      font-size: 18pt;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 8px;
      margin-top: 24px;
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    h1 .badge {
      font-size: 9pt;
      background: #2563eb;
      color: white;
      padding: 2px 8px;
      border-radius: 4px;
      vertical-align: middle;
    }

    h2 {
      font-size: 13pt;
      margin-top: 18px;
      margin-bottom: 8px;
      color: #1e3a8a;
    }

    h3 {
      font-size: 11pt;
      margin-top: 12px;
      margin-bottom: 6px;
      color: #334155;
    }

    p {
      margin-bottom: 10px;
      text-align: justify;
    }

    ul, ol {
      margin-left: 20px;
      margin-bottom: 12px;
    }

    li {
      margin-bottom: 4px;
    }

    code {
      font-family: 'JetBrains Mono', Consolas, monospace;
      font-size: 8.5pt;
      background: #f1f5f9;
      color: #0f172a;
      padding: 1px 5px;
      border-radius: 4px;
      border: 1px solid #e2e8f0;
    }

    pre {
      background: #0f172a;
      color: #f8fafc;
      padding: 12px 14px;
      border-radius: 6px;
      font-family: 'JetBrains Mono', Consolas, monospace;
      font-size: 8pt;
      line-height: 1.45;
      margin-bottom: 12px;
      overflow-x: auto;
      border-left: 4px solid #3b82f6;
    }

    pre code {
      background: transparent;
      color: inherit;
      padding: 0;
      border: none;
      font-size: 8pt;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0 16px 0;
      font-size: 8.5pt;
    }

    th, td {
      border: 1px solid #cbd5e1;
      padding: 7px 10px;
      text-align: left;
      vertical-align: top;
    }

    th {
      background: #f1f5f9;
      color: #0f172a;
      font-weight: 600;
    }

    tr:nth-child(even) td {
      background: #f8fafc;
    }

    .alert {
      border-radius: 6px;
      padding: 10px 14px;
      margin: 12px 0;
      font-size: 8.5pt;
      border-left: 4px solid;
    }

    .alert-info {
      background: #eff6ff;
      border-color: #3b82f6;
      color: #1e40af;
    }

    .alert-warning {
      background: #fffbeb;
      border-color: #f59e0b;
      color: #92400e;
    }

    .alert-success {
      background: #f0fdf4;
      border-color: #10b981;
      color: #065f46;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin-bottom: 12px;
    }

    .card {
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 10px 12px;
      background: #ffffff;
      box-shadow: 0 1px 2px rgba(0,0,0,0.03);
    }

    .card h4 {
      font-size: 9.5pt;
      color: #1e3a8a;
      margin-bottom: 4px;
    }

    .card p {
      font-size: 8pt;
      color: #64748b;
      margin-bottom: 0;
      text-align: left;
    }

    .keyword { color: #f472b6; }
    .fn { color: #60a5fa; }
    .str { color: #34d399; }
    .comment { color: #94a3b8; font-style: italic; }
    .type { color: #fbbf24; }
  </style>
</head>
<body>

  <!-- COVER PAGE -->
  <div class="cover-page">
    <div>
      <span class="cover-badge">Dokumentasi Teknis & Arsitektur</span>
      <h1 class="cover-title" style="border:none; padding:0; margin-bottom:12px;">Panduan Lengkap Arsitektur API Service</h1>
      <p class="cover-subtitle">
        Blueprint modular, type-safe, dan terpusat untuk komunikasi antara Frontend React dan Backend Express pada ekosistem JunAI.
      </p>
    </div>

    <div>
      <div class="alert alert-info" style="margin-bottom: 24px;">
        <strong>Tujuan Panduan:</strong> Menjelaskan secara mendalam konsep arsitektur di folder <code>frontend/src/services/api/</code>, perbandingan dengan <code>fetch()</code> konvensional, bedah seluruh berkas, serta tata cara melakukan <em>debugging</em> dan <em>maintenance</em> mandiri secara berkelanjutan.
      </div>

      <div class="cover-meta">
        <div>
          <strong>Aplikasi:</strong>
          JunAI - AI Meeting & Task Management System
        </div>
        <div>
          <strong>Lokasi Kode:</strong>
          <code>frontend/src/services/api/</code>
        </div>
        <div>
          <strong>Target Pembaca:</strong>
          Frontend Developer, Full-stack Developer, Code Maintainer
        </div>
        <div>
          <strong>Tanggal Rilis:</strong>
          November 2026
        </div>
      </div>
    </div>
  </div>

  <!-- BAB 1: KONSEP & MENGAPA PERLU SERVICE LAYER -->
  <h1><span class="badge">Bab 1</span> Mengapa Beralih dari <code>fetch()</code> Sederhana ke Service Layer?</h1>
  
  <p>
    Ketika baru memulai pengembangan aplikasi web, memanggil API dengan <code>fetch()</code> biasa di dalam komponen React adalah cara paling lumrah:
  </p>
  <pre><code><span class="comment">// ❌ Cara Konvensional (Raw fetch di dalam komponen)</span>
<span class="keyword">useEffect</span>(() =&gt; {
  <span class="fn">fetch</span>(<span class="str">'http://localhost:3000/api/v1/users'</span>)
    .<span class="fn">then</span>(res =&gt; {
      <span class="keyword">if</span> (!res.ok) <span class="keyword">throw</span> <span class="keyword">new</span> <span class="type">Error</span>(<span class="str">'Gagal ambil data'</span>);
      <span class="keyword">return</span> res.<span class="fn">json</span>();
    })
    .<span class="fn">then</span>(json =&gt; <span class="fn">setUsers</span>(json.data))
    .<span class="fn">catch</span>(err =&gt; <span class="fn">setError</span>(err.message));
}, []);</code></pre>

  <p>
    Metode di atas memang berhasil untuk aplikasi prototipe kecil dengan 1 atau 2 endpoint. Namun, saat aplikasi berkembang menjadi aplikasi skala besar dengan puluhan fitur (seperti <em>User Management</em>, <em>Voice Recording</em>, <em>Document Export</em>, <em>Notifikasi Real-time</em>, dan <em>Reminders</em>), metode raw <code>fetch()</code> menimbulkan masalah besar:
  </p>

  <table>
    <thead>
      <tr>
        <th style="width: 28%;">Tantangan / Masalah</th>
        <th style="width: 36%;">Kelemahan Raw <code>fetch()</code></th>
        <th style="width: 36%;">Solusi dengan Service Layer JunAI</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>URL & Endpoint Tersebar</strong></td>
        <td>URL seperti <code>http://localhost:3000/api/v1/...</code> ditulis ulang di 50+ tempat. Jika port atau domain berubah, semua file harus diedit manual.</td>
        <td>Base URL dikonfigurasi <strong>1 kali</strong> di <code>client.ts</code> dan memanfaatkan proxy Vite (<code>/api</code>, <code>/discord</code>).</td>
      </tr>
      <tr>
        <td><strong>Penanganan Error Berulang</strong></td>
        <td><code>fetch()</code> <strong>tidak melempar error</strong> pada status 400, 404, atau 500! Developer harus manual menulis <code>if (!res.ok)</code> di setiap panggilan.</td>
        <td>Otomatis ditangkap oleh <code>errors.ts</code>, melempar objek <code>ApiError</code> seragam dengan pesan ramah bahasa Indonesia.</td>
      </tr>
      <tr>
        <td><strong>Type Safety (TypeScript)</strong></td>
        <td>Data hasil fetch bertipe <code>any</code>. Salah ketik nama properti (misal <code>user.username</code> vs <code>user.name</code>) baru ketahuan saat aplikasi crash di browser.</td>
        <td>Semua request dan response memiliki tipe ketat DTO (<em>Data Transfer Object</em>) di <code>types.ts</code> yang sinkron dengan database Prisma.</td>
      </tr>
      <tr>
        <td><strong>Abort & Memory Leak</strong></td>
        <td>Jika user berpindah halaman sebelum respon fetch selesai, komponen unmount dan memicu memory leak console warning.</td>
        <td>Hook <code>useApiQuery</code> otomatis menyertakan <code>AbortController</code> untuk membatalkan koneksi saat komponen unmount.</td>
      </tr>
      <tr>
        <td><strong>Autentikasi (JWT)</strong></td>
        <td>Header <code>Authorization: Bearer &lt;token&gt;</code> harus disisipkan manual di setiap opsi fetch.</td>
        <td>Cukup pasang 1 baris <em>Request Interceptor</em> di <code>client.ts</code>, semua request otomatis membawa token.</td>
      </tr>
    </tbody>
  </table>

  <!-- BAB 2: ARSITEKTUR 6-LAYER -->
  <h1><span class="badge">Bab 2</span> Arsitektur 6-Layer API Service JunAI</h1>

  <p>
    Struktur folder <code>frontend/src/services/api/</code> dirancang dengan pola <strong>Layered Architecture</strong> yang memisahkan tanggung jawab (<em>Separation of Concerns</em>). Aliran data dari UI ke Server berjalan secara sistematis:
  </p>

  <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; margin: 12px 0;">
    <div style="font-family: 'JetBrains Mono', monospace; font-size: 8.5pt; line-height: 1.6; color: #0f172a;">
      <span style="color:#2563eb; font-weight:bold;">[React UI Component]</span> (e.g. UsersRbacScreen.tsx, DocumentsScreen.tsx)<br>
      &nbsp;&nbsp;&nbsp;&nbsp;↓ <em>(Memanggil Hook atau fungsi API)</em><br>
      <span style="color:#7c3aed; font-weight:bold;">[Layer 5: React Hooks]</span> (<code>hooks.ts</code>: useApiQuery, useApiMutation)<br>
      &nbsp;&nbsp;&nbsp;&nbsp;↓ <em>(Mengatur state loading, data, error, abort signal)</em><br>
      <span style="color:#059669; font-weight:bold;">[Layer 4: Domain Modules]</span> (<code>users.api.ts</code>, <code>documents.api.ts</code>, <code>discord.api.ts</code>)<br>
      &nbsp;&nbsp;&nbsp;&nbsp;↓ <em>(Validasi tipe & kontrak DTO dari <code>types.ts</code>)</em><br>
      <span style="color:#d97706; font-weight:bold;">[Layer 1 & 2: Client Engine & Error Handler]</span> (<code>client.ts</code>, <code>errors.ts</code>)<br>
      &nbsp;&nbsp;&nbsp;&nbsp;↓ <em>(Interceptors, Query Params Builder, Timeout Abort, Fetch API native)</em><br>
      <span style="color:#dc2626; font-weight:bold;">[Backend Express API Server]</span> (http://localhost:3000 / SQLite Prisma)
    </div>
  </div>

  <div class="grid-2">
    <div class="card">
      <h4>1. Core Engine (client.ts)</h4>
      <p>Mengatur konfigurasi global, base URL, timeout, interceptor, dan pembungkus native <code>fetch()</code>.</p>
    </div>
    <div class="card">
      <h4>2. Error Normalizer (errors.ts)</h4>
      <p>Mengubah status HTTP 4xx/5xx dan kegagalan jaringan menjadi kelas <code>ApiError</code> yang informatif.</p>
    </div>
    <div class="card">
      <h4>3. Contract Types (types.ts)</h4>
      <p>Menampung ratusan interface TypeScript untuk request payload, response data, dan DTO entitas.</p>
    </div>
    <div class="card">
      <h4>4. Domain Modules (*.api.ts)</h4>
      <p>Kumpulan fungsi API spesifik per fitur (users, roles, documents, reminders, notifications, discord).</p>
    </div>
    <div class="card">
      <h4>5. React Hooks (hooks.ts)</h4>
      <p>Custom hook deklaratif untuk mengikat panggilan API ke siklus hidup komponen React.</p>
    </div>
    <div class="card">
      <h4>6. Facade Index (index.ts)</h4>
      <p>Pintu gerbang tunggal ekspor, memungkinkan akses seragam via <code>import { api } from '@/services/api'</code>.</p>
    </div>
  </div>

  <div class="page-break"></div>

  <!-- BAB 3: BEDAH TUNTAS FILE-BY-FILE -->
  <h1><span class="badge">Bab 3</span> Penjelasan Rinci File-by-File</h1>

  <h2>1. <code>client.ts</code> — Mesin Eksekutor Utama (HTTP Engine)</h2>
  <p>
    Berkas ini adalah jantung dari seluruh komunikasi HTTP. Di dalamnya terdapat class <code>FetchApiClient</code> dan satu objek singleton siap pakai bernama <code>apiClient</code>.
  </p>
  <ul>
    <li><strong>Deteksi Base URL Otomatis:</strong> Mengecek apakah environment variable <code>VITE_API_BASE_URL</code> ada. Jika kosong (default dev), base URL memakai string kosong <code>""</code> agar request otomatis diteruskan ke <strong>Vite Dev Proxy</strong> (yang sudah kita mapping di <code>vite.config.ts</code> ke port 3000). Ini menghindari masalah CORS saat development!</li>
    <li><strong>Sistem Interceptor:</strong>
      <ul>
        <li><code>addRequestInterceptor()</code>: Memungkinkan Anda mengubah URL atau menambahkan header (misalnya token auth) secara terpusat sebelum request dikirim.</li>
        <li><code>addResponseInterceptor()</code>: Menangkap hasil respon sebelum sampai ke komponen UI.</li>
        <li><code>addErrorInterceptor()</code>: Menangkap error global (misalnya jika error 401, otomatis redirect ke halaman Login).</li>
      </ul>
    </li>
    <li><strong>Pembuat Query Parameter Cerdas (<code>buildUrl</code>):</strong> Mengubah object JavaScript seperti <code>{ page: 1, search: "rapat" }</code> menjadi query string bersih <code>?page=1&search=rapat</code> tanpa perlu merangkai string manual.</li>
    <li><strong>Deteksi Format Respon Fleksibel:</strong> Mengecek header <code>Content-Type</code> respon:
      <ul>
        <li>Bila JSON: diparse dengan <code>response.json()</code>.</li>
        <li>Bila PDF atau file binary (misal export dokumen): otomatis diparse sebagai <code>response.blob()</code>.</li>
        <li>Bila teks biasa: diparse sebagai <code>response.text()</code>.</li>
      </ul>
    </li>
    <li><strong>Metode Helper Singkat:</strong> Menyediakan <code>client.get()</code>, <code>client.post()</code>, <code>client.put()</code>, <code>client.patch()</code>, <code>client.delete()</code>, dan <code>client.upload()</code> (khusus multipart form-data).</li>
  </ul>

  <h2>2. <code>types.ts</code> — Definisi Kontrak Data (TypeScript Interfaces)</h2>
  <p>
    Berkas ini memastikan kode Anda 100% <em>Type-Safe</em>. Jika backend mengubah nama field, TypeScript compiler akan langsung memperingatkan Anda sebelum kode dijalankan.
  </p>
  <ul>
    <li><code>ApiResponse&lt;T&gt;</code>: Struktur standar respon tunggal backend JunAI (<code>{ success, message, data, meta }</code>).</li>
    <li><code>ApiPaginatedResponse&lt;T&gt;</code>: Struktur respon paginasi dengan metadata <code>total</code>, <code>page</code>, <code>totalPages</code>, <code>hasNextPage</code>, dll.</li>
    <li><strong>DTO Spesifik Domain:</strong>
      <ul>
        <li><code>UserDto</code>, <code>CreateUserDto</code>, <code>UpdateUserDto</code></li>
        <li><code>RoleDto</code>, <code>CreateRoleDto</code></li>
        <li><code>MeetWiseDocumentDto</code>, <code>CreateMeetWiseDocumentDto</code></li>
        <li><code>ReminderDto</code>, <code>CreateReminderDto</code></li>
        <li><code>NotificationDto</code>, <code>CreateNotificationDto</code></li>
        <li><code>ChatHistoryDto</code>, <code>ChatMessageDetailDto</code></li>
        <li><code>DiscordStatusDto</code>, <code>DiscordVoiceMemberDto</code>, <code>DiscordChannelsResponseDto</code></li>
      </ul>
    </li>
  </ul>

  <h2>3. <code>errors.ts</code> — Normalisasi & Penanganan Kesalahan</h2>
  <p>
    Salah satu kelemahan terbesar native <code>fetch()</code> adalah ia menganggap status HTTP 404 atau 500 sebagai operasi sukses (tidak masuk ke blok <code>catch</code>). Berkas <code>errors.ts</code> mengatasi masalah ini dengan tuntas:
  </p>
  <ul>
    <li><strong>Kelas <code>ApiError</code>:</strong> Subclass dari <code>Error</code> bawaan JavaScript yang diperkaya dengan field:
      <code>statusCode</code>, <code>statusText</code>, <code>endpoint</code>, <code>method</code>, <code>validationErrors</code>, dan <code>userMessage</code>.</li>
    <li><strong>Penerjemah Bahasa Ramah (<code>getDefaultUserMessage</code>):</strong>
      Secara otomatis mengubah kode HTTP teknis menjadi pesan bahasa Indonesia yang mudah dipahami oleh pengguna di layar UI:
      <ul>
        <li><code>0 (Network Error)</code> → <em>"Gagal terhubung ke server. Periksa koneksi internet atau pastikan backend aktif."</em></li>
        <li><code>400</code> → <em>"Permintaan tidak valid. Mohon periksa kembali data yang dimasukkan."</em></li>
        <li><code>401</code> → <em>"Sesi Anda telah berakhir. Silakan login kembali."</em></li>
        <li><code>403</code> → <em>"Anda tidak memiliki hak akses untuk aksi ini."</em></li>
        <li><code>404</code> → <em>"Data tidak ditemukan."</em></li>
        <li><code>409</code> → <em>"Terjadi konflik data (misalnya email/username sudah terdaftar)."</em></li>
        <li><code>500</code> → <em>"Terjadi kendala pada server backend."</em></li>
      </ul>
    </li>
    <li><strong>Console Logger Khusus Developer (<code>logErrorForDeveloper</code>):</strong>
      Saat berjalan di mode Development (<code>import.meta.env.DEV</code>), error otomatis dicetak di Browser Developer Tools dengan <code>console.groupCollapsed</code> yang rapi, menampilkan URL, method, payload backend asli, dan stack trace tanpa mengotori console pengguna di production.</li>
  </ul>

  <div class="page-break"></div>

  <h2>4. <code>hooks.ts</code> — Reusable Custom React Hooks</h2>
  <p>
    Menghilangkan kebiasaan menulis <code>useState</code> berulang-ulang untuk <code>data</code>, <code>loading</code>, dan <code>error</code> di setiap komponen UI.
  </p>

  <div class="grid-2">
    <div class="card">
      <h4>useApiQuery&lt;T&gt;</h4>
      <p><strong>Digunakan untuk membaca data (GET).</strong> Otomatis berjalan saat komponen dirender, memiliki penanganan AbortSignal (mencegah memory leak saat unmount), dan menyediakan fungsi <code>refetch()</code> untuk memuat ulang data saat tombol refresh diklik.</p>
    </div>
    <div class="card">
      <h4>useApiMutation&lt;TData, TVariables&gt;</h4>
      <p><strong>Digunakan untuk aksi mutasi data (POST / PUT / DELETE).</strong> Tidak langsung berjalan saat render, melainkan menghasilkan fungsi <code>mutate(payload)</code> yang dipanggil saat user menekan tombol simpan atau submit form.</p>
    </div>
  </div>

  <pre><code><span class="comment">// Contoh penggunaan useApiQuery di komponen</span>
<span class="keyword">const</span> { data, loading, errorMessage, refetch } = <span class="fn">useApiQuery</span>(
  (signal) =&gt; <span class="fn">api.users.getUsers</span>({ page: 1, limit: 10 }),
  [] <span class="comment">// dependencies</span>
);</code></pre>

  <h2>5. Berkas Domain API (<code>*.api.ts</code>)</h2>
  <p>
    Setiap berkas domain bertanggung jawab atas satu entitas bisnis di backend:
  </p>
  <table>
    <thead>
      <tr>
        <th>Nama File</th>
        <th>Endpoint Utama</th>
        <th>Fungsi Utama</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><code>users.api.ts</code></td>
        <td><code>/api/v1/users</code></td>
        <td>Ambil daftar user berpaginasi, detail user by ID, buat user, update, hapus user.</td>
      </tr>
      <tr>
        <td><code>roles.api.ts</code></td>
        <td><code>/api/v1/roles</code></td>
        <td>Manajemen peran akses pengguna (Admin, Lead, Staff) dan izin RBAC.</td>
      </tr>
      <tr>
        <td><code>documents.api.ts</code></td>
        <td><code>/api/v1/documents</code></td>
        <td>CRUD dokumen MeetWise hasil notulensi AI beserta riwayat perubahannya.</td>
      </tr>
      <tr>
        <td><code>reminders.api.ts</code></td>
        <td><code>/api/v1/reminders</code></td>
        <td>Manajemen pengingat jadwal (Kick Off, Deadline, Follow Up) yang terjadwal.</td>
      </tr>
      <tr>
        <td><code>notifications.api.ts</code></td>
        <td><code>/api/v1/notifications</code></td>
        <td>Ambil notifikasi, hitung unread count, tandai sudah dibaca (mark as read).</td>
      </tr>
      <tr>
        <td><code>chats.api.ts</code></td>
        <td><code>/api/v1/chats</code></td>
        <td>Riwayat pesan chat asisten AI dan pengiriman prompt interaktif.</td>
      </tr>
      <tr>
        <td><code>discord.api.ts</code></td>
        <td><code>/discord/*</code>, <code>/summarize-meeting</code></td>
        <td>Cek status bot Discord, scan voice channels, bot join voice, record audio, dan AI summarize meeting (upload audio ke Gemini AI & ekspor PDF).</td>
      </tr>
      <tr>
        <td><code>health.api.ts</code></td>
        <td><code>/api/v1/health</code></td>
        <td>Ping status server dan database SQLite.</td>
      </tr>
    </tbody>
  </table>

  <h2>6. <code>index.ts</code> — Gerbang Utama (Single Facade)</h2>
  <p>
    Mengumpulkan seluruh domain API ke dalam satu objek tunggal <code>api</code>. Di seluruh aplikasi, developer cukup mengimpor:
  </p>
  <pre><code><span class="keyword">import</span> { api, <span class="keyword">type</span> UserDto } <span class="keyword">from</span> <span class="str">'@/services/api'</span>;

<span class="comment">// Sekarang Anda bisa mengakses semuanya melalui autocomplete IDE:</span>
api.users.<span class="fn">getUsers</span>();
api.documents.<span class="fn">createDocument</span>({ ... });
api.discord.<span class="fn">joinVoice</span>({ ... });
api.notifications.<span class="fn">markAllAsRead</span>();</code></pre>

  <div class="page-break"></div>

  <!-- BAB 4: PERBANDINGAN KODE BEFORE VS AFTER -->
  <h1><span class="badge">Bab 4</span> Perbandingan Nyata: Before vs After</h1>

  <h2>Skenario: Menampilkan Daftar Pengguna di Layar Admin</h2>

  <h3>Pendekatan Lama (Raw <code>fetch()</code> Sederhana):</h3>
  <pre><code><span class="comment">// ❌ KODE LAMA: 40+ baris penuh boilerplate dan rawan bug</span>
<span class="keyword">const</span> [users, setUsers] = <span class="fn">useState</span>([]);
<span class="keyword">const</span> [loading, setLoading] = <span class="fn">useState</span>(<span class="keyword">true</span>);
<span class="keyword">const</span> [err, setErr] = <span class="fn">useState</span>(<span class="keyword">null</span>);

<span class="keyword">useEffect</span>(() =&gt; {
  <span class="keyword">let</span> isMounted = <span class="keyword">true</span>;
  <span class="keyword">const</span> controller = <span class="keyword">new</span> <span class="type">AbortController</span>();

  <span class="fn">fetch</span>(<span class="str">'http://localhost:3000/api/v1/users?page=1&limit=10'</span>, {
    signal: controller.signal
  })
    .<span class="fn">then</span>((res) =&gt; {
      <span class="keyword">if</span> (!res.ok) <span class="keyword">throw</span> <span class="keyword">new</span> <span class="type">Error</span>(<span class="str">'Server error: '</span> + res.status);
      <span class="keyword">return</span> res.<span class="fn">json</span>();
    })
    .<span class="fn">then</span>((result) =&gt; {
      <span class="keyword">if</span> (isMounted) {
        <span class="fn">setUsers</span>(result.data);
        <span class="fn">setLoading</span>(<span class="keyword">false</span>);
      }
    })
    .<span class="fn">catch</span>((error) =&gt; {
      <span class="keyword">if</span> (isMounted &amp;&amp; error.name !== <span class="str">'AbortError'</span>) {
        <span class="fn">setErr</span>(error.message);
        <span class="fn">setLoading</span>(<span class="keyword">false</span>);
      }
    });

  <span class="keyword">return</span> () =&gt; {
    isMounted = <span class="keyword">false</span>;
    controller.<span class="fn">abort</span>();
  };
}, []);</code></pre>

  <h3>Pendekatan Baru (Dengan Service Layer & Hook):</h3>
  <pre><code><span class="comment">// ✅ KODE BARU: Cukup 4 baris, 100% type-safe, auto-abort, dan pesan error ramah!</span>
<span class="keyword">import</span> { api, useApiQuery } <span class="keyword">from</span> <span class="str">'@/services/api'</span>;

<span class="keyword">const</span> { data, loading, errorMessage, refetch } = <span class="fn">useApiQuery</span>(
  () =&gt; api.users.<span class="fn">getUsers</span>({ page: 1, limit: 10 }),
  []
);
<span class="keyword">const</span> users = data?.data ?? [];</code></pre>

  <div class="alert alert-success">
    <strong>Keuntungan:</strong> Kode berkurang hingga 80%, tidak ada resiko lupa <code>res.json()</code> atau <code>isMounted</code>, dan TypeScript otomatis mengenali bahwa <code>users</code> adalah array dari <code>UserDto</code> lengkap dengan autocompletion di VS Code!
  </div>

  <div class="page-break"></div>

  <!-- BAB 5: PANDUAN DEBUGGING & MAINTENANCE -->
  <h1><span class="badge">Bab 5</span> Panduan Praktis Debugging & Maintenance Mandiri</h1>

  <p>
    Berikut adalah langkah demi langkah praktis untuk merawat, memperbaiki, dan memperluas sistem API ini di masa mendatang:
  </p>

  <h2>1. Cara Melakukan Debugging Jika Terjadi Error</h2>
  <ol>
    <li>
      <strong>Buka Chrome / Edge DevTools (F12) → Tab Console:</strong><br>
      Ketika terjadi kesalahan (misal backend mati atau validasi gagal), service layer otomatis mencetak grup log berwarna merah:
      <code>🚨 [API Error] GET /api/v1/users - Status: 400</code>.<br>
      Klik tanda panah pada log tersebut untuk melihat:
      <ul>
        <li><code>User Message</code>: Kalimat yang dilihat pengguna di layar.</li>
        <li><code>Raw Backend Payload</code>: JSON asli yang dikirim dari server Express.</li>
        <li><code>Validation Errors</code>: Detail input field mana yang tidak lolos validasi.</li>
      </ul>
    </li>
    <li>
      <strong>Cek Tab Network:</strong><br>
      Pilih filter <strong>Fetch/XHR</strong>. Klik request yang berwarna merah (status 4xx/5xx). Buka sub-tab <strong>Payload</strong> untuk melihat data yang dikirim frontend, dan sub-tab <strong>Response</strong> untuk melihat pesan server.
    </li>
    <li>
      <strong>Jika Muncul Error "Network Error / Gagal terhubung ke server":</strong>
      <ul>
        <li>Pastikan backend Express sudah berjalan (buka terminal backend dan jalankan <code>npm run dev</code>).</li>
        <li>Pastikan port server di <code>backend/.env</code> adalah <code>3000</code> atau sesuai target proxy di <code>vite.config.ts</code>.</li>
      </ul>
    </li>
  </ol>

  <h2>2. Cara Menambahkan Endpoint Baru ke dalam Proyek</h2>
  <p>Misalnya di masa depan backend menambahkan fitur <strong>"Tags"</strong> (<code>/api/v1/tags</code>):</p>
  <ol>
    <li>
      <strong>Langkah 1: Tambahkan Tipe di <code>types.ts</code></strong>
      <pre><code><span class="keyword">export interface</span> <span class="type">TagDto</span> {
  id: <span class="type">number</span>;
  name: <span class="type">string</span>;
}</code></pre>
    </li>
    <li>
      <strong>Langkah 2: Buat File Domain Baru <code>frontend/src/services/api/tags.api.ts</code></strong>
      <pre><code><span class="keyword">import</span> { apiClient, FetchApiClient } <span class="keyword">from</span> <span class="str">'./client'</span>;
<span class="keyword">import type</span> { ApiResponse, TagDto } <span class="keyword">from</span> <span class="str">'./types'</span>;

<span class="keyword">export const</span> <span class="fn">createTagsApi</span> = (client: FetchApiClient = apiClient) =&gt; ({
  getTags: (): <span class="type">Promise</span>&lt;ApiResponse&lt;TagDto[]&gt;&gt; =&gt; {
    <span class="keyword">return</span> client.<span class="fn">get</span>(<span class="str">'/api/v1/tags'</span>);
  },
});

<span class="keyword">export const</span> tagsApi = <span class="fn">createTagsApi</span>();</code></pre>
    </li>
    <li>
      <strong>Langkah 3: Daftarkan di <code>index.ts</code></strong>
      <pre><code><span class="keyword">import</span> { tagsApi } <span class="keyword">from</span> <span class="str">'./tags.api'</span>;

<span class="keyword">export const</span> api = {
  ...
  tags: tagsApi,
};</code></pre>
    </li>
  </ol>

  <h2>3. Cara Memasang Token Autentikasi (JWT) di Masa Depan</h2>
  <p>
    Jika nanti aplikasi Anda menggunakan sistem login dengan Bearer Token di <code>localStorage</code>, Anda cukup menambahkan satu baris di <code>client.ts</code> tanpa mengubah ratusan file komponen:
  </p>
  <pre><code><span class="comment">// Di dalam frontend/src/services/api/client.ts atau saat aplikasi pertama kali boot:</span>
apiClient.<span class="fn">addRequestInterceptor</span>((url, config) =&gt; {
  <span class="keyword">const</span> token = localStorage.<span class="fn">getItem</span>(<span class="str">'auth_token'</span>);
  <span class="keyword">if</span> (token) {
    config.headers = {
      ...config.headers,
      <span class="str">'Authorization'</span>: <span class="str">\`Bearer \${token}\`</span>,
    };
  }
  <span class="keyword">return</span> { url, config };
});</code></pre>

  <div class="alert alert-info">
    <strong>Ringkasan:</strong> Dengan arsitektur ini, kode Anda bersih, terorganisir rapi, aman dari typo TypeScript, mudah dirawat saat backend berganti URL atau skema, dan sangat ramah untuk developer selanjutnya.
  </div>

</body>
</html>
  `;

  const tempUserDataDir = path.resolve(
    __dirname,
    ".puppeteer_tmp_" + Date.now(),
  );
  const browser = await puppeteer.launch({
    headless: "new",
    userDataDir: tempUserDataDir,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setContent(htmlContent, { waitUntil: "networkidle0" });

  const outputPath = path.resolve(__dirname, "../DOKUMENTASI_API_SERVICES.pdf");

  await page.pdf({
    path: outputPath,
    format: "A4",
    printBackground: true,
    margin: {
      top: "15mm",
      bottom: "15mm",
      left: "15mm",
      right: "15mm",
    },
  });

  await browser.close();

  try {
    fs.rmSync(tempUserDataDir, { recursive: true, force: true });
  } catch (e) {}

  console.log(`✅ PDF Document successfully generated at: ${outputPath}`);
}

generatePdf().catch((err) => {
  console.error("❌ Failed to generate PDF:", err);
  process.exit(1);
});
