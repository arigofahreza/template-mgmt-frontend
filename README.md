# Template Management Frontend

Frontend application untuk mengelola template notifikasi menggunakan Next.js, React, dan Tailwind CSS.

##  Teknologi

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS**
- **Axios** untuk HTTP requests
- **Dummy Authentication** (username: admin, password: admin123)

##  Struktur Project

```
template-mgmt-frontend/
 app/
    login/
       page.jsx           # Halaman login
    templates/
       [id]/
          page.jsx       # Detail & edit template
       create/
          page.jsx       # Buat template baru
       page.jsx           # List semua template
    layout.jsx             # Root layout
    page.jsx               # Dashboard (home)
    globals.css
 components/
    Navbar.jsx             # Top navigation bar
    Sidebar.jsx            # Side navigation menu
    TemplateForm.jsx       # Form untuk create/edit template
 lib/
    api.js                 # Axios instance
    auth.js                # Authentication helpers
 package.json
 README.md
```

##  Instalasi & Menjalankan

### 1. Install dependencies
```bash
npm install
```

### 2. Pastikan Backend Berjalan
Backend harus berjalan di **http://localhost:8123**

### 3. Jalankan Development Server
```bash
npm run dev
```

Aplikasi akan berjalan di **http://localhost:3000**

##  Login

Gunakan kredensial berikut untuk login:
- **Username**: admin
- **Password**: admin123

##  Fitur

### 1. Authentication
- Login dummy (tidak menggunakan JWT/session dari server)
- Redirect ke /login jika belum login
- Logout menghapus flag dari localStorage

### 2. Template Management
- **List Templates**: Lihat semua template dengan tabel responsif
- **Search**: Cari template berdasarkan nama atau subject
- **Filter**: Filter template berdasarkan channel (email/wa)
- **Create**: Tambah template baru
- **View/Edit**: Lihat detail dan edit template
- **Delete**: Hapus template

### 3. API Endpoints (Backend)
- GET /templates - Ambil semua template
- GET /templates/{id} - Ambil template by ID
- POST /templates - Buat template baru
- PUT /templates/{id} - Update template
- DELETE /templates/{id} - Hapus template

##  UI Components

### Navbar
- Menampilkan username yang login
- Tombol logout

### Sidebar
- Menu navigasi:
  - Dashboard
  - Templates

### Template Form
- Input: name, channel, subject, body
- JSON editor untuk metadatas dan variables
- Checkbox untuk is_active
- Validasi form

##  Data Template

Format data template:
```json
{
  "name": "string",
  "channel": "email/wa",
  "subject": "string",
  "body": "string",
  "metadatas": {},
  "variables": {},
  "is_active": true
}
```

##  Development

### Build Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Lint
```bash
npm run lint
```

##  Catatan

- Frontend menggunakan localStorage untuk menyimpan status login
- Tidak ada real authentication dengan backend
- Error handling sudah diimplementasikan untuk semua API calls
- Loading states tersedia di semua halaman
- UI responsif untuk mobile dan desktop

##  Koneksi Backend

Base URL backend dikonfigurasi di **lib/api.js**:
```javascript
baseURL: 'http://localhost:8123'
```

Pastikan backend running sebelum menggunakan aplikasi.
