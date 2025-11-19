# QUICK START GUIDE

##  Cara Menjalankan Project

### 1. Pastikan Backend Running
Sebelum menjalankan frontend, pastikan backend sudah berjalan di:
**http://localhost:8123**

### 2. Jalankan Development Server
```bash
npm run dev
```

### 3. Buka di Browser
Aplikasi akan berjalan di: **http://localhost:3000**

### 4. Login
Gunakan kredensial berikut:
- Username: **admin**
- Password: **admin123**

---

##  Struktur Project

```
template-mgmt-frontend/
 app/                        # Next.js App Router pages
    login/page.jsx         #  Halaman login
    templates/
       page.jsx           #  List templates
       create/page.jsx    #  Create template
       [id]/page.jsx      #  View/Edit template
    layout.jsx             #  Root layout
    page.jsx               #  Dashboard
 components/                 # Reusable components
    Navbar.jsx             #  Top navigation
    Sidebar.jsx            #  Side menu
    TemplateForm.jsx       #  Template form
 lib/                        # Utilities
     api.js                 #  Axios instance
     auth.js                #  Auth helpers
```

---

##  Fitur yang Tersedia

###  Authentication
- Login dummy (localStorage-based)
- Protected routes
- Logout functionality

###  Template Management
- **List Templates** - Tabel dengan search & filter
- **Create Template** - Form untuk template baru
- **View/Edit Template** - Detail dan edit template
- **Delete Template** - Hapus template

###  UI Features
- Responsive design (mobile & desktop)
- Loading states
- Error handling
- Clean Tailwind CSS styling

---

##  API Endpoints (Backend Required)

- GET /templates - List semua template
- GET /templates/:id - Detail template
- POST /templates - Create template baru
- PUT /templates/:id - Update template
- DELETE /templates/:id - Delete template

---

##  Tips Development

### Melihat Error
Buka browser console (F12) untuk melihat error API atau runtime errors.

### Hot Reload
Next.js secara otomatis reload saat ada perubahan file.

### Build Production
```bash
npm run build
npm start
```

---

##  Format Data Template

```json
{
  "name": "Welcome Email",
  "channel": "email",
  "subject": "Welcome to Our Platform",
  "body": "Hello {{name}}, welcome!",
  "metadatas": {
    "category": "onboarding"
  },
  "variables": {
    "name": "User"
  },
  "is_active": true
}
```

---

##  Troubleshooting

### Error: Cannot connect to backend
- Pastikan backend berjalan di http://localhost:8123
- Cek CORS settings di backend

### Error: Module not found
```bash
npm install
```

### Port 3000 sudah digunakan
```bash
# Ganti port
npm run dev -- -p 3001
```

---

##  Next Steps

1. **Jalankan Backend** di http://localhost:8123
2. **Run Frontend**: npm run dev
3. **Login** dengan admin/admin123
4. **Mulai Kelola Templates** 

Happy Coding! 
