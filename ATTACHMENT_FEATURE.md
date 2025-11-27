# Attachment Upload Feature

## Fitur yang Ditambahkan

Fitur upload attachment untuk template telah ditambahkan ke aplikasi. Fitur ini memungkinkan user untuk:

1. **Upload file attachment** saat membuat template baru
2. **Upload file tambahan** saat mengedit template yang sudah ada
3. **Melihat existing attachments** pada template
4. **Menghapus attachment** yang sudah ada atau file baru yang dipilih
5. **Melihat jumlah attachment** di halaman list templates

## Perubahan File

### 1. `components/TemplateForm.jsx`
- Menambahkan state `selectedFiles` untuk file yang baru dipilih
- Menambahkan state `existingAttachments` untuk attachment yang sudah ada
- Menambahkan fungsi `handleFileSelect` untuk memilih file
- Menambahkan fungsi `removeFile` untuk menghapus file terpilih
- Menambahkan fungsi `removeExistingAttachment` untuk menghapus attachment yang sudah ada
- Menambahkan UI untuk upload file dengan drag & drop area
- Menampilkan list file yang dipilih dan existing attachments
- Update `handleSubmit` untuk mengirim files dan existingAttachments ke parent

### 2. `app/templates/create/page.jsx`
- Update `handleSubmit` untuk menggunakan `FormData` dengan `multipart/form-data`
- Mengirim file attachment ke backend endpoint `/templates/add`
- Set header `Content-Type: multipart/form-data`

### 3. `app/templates/[id]/page.jsx`
- Update `handleSubmit` untuk menggunakan `FormData` dengan `multipart/form-data`
- Mengirim file baru dan flag `keep_existing_attachments` ke backend
- Mengirim ke endpoint `/templates/update/{id}`

### 4. `app/templates/page.jsx`
- Menambahkan kolom "Attachments" di tabel list templates
- Menampilkan jumlah file attachment untuk setiap template
- Icon 📎 untuk menunjukkan template memiliki attachment

## Backend API yang Digunakan

### POST `/api/v1/templates/add`
**Content-Type**: `multipart/form-data`

**Fields**:
- `name` (string, required): Nama template
- `channel` (string, required): Channel (email/wa/sms)
- `subject` (string, optional): Subject untuk email
- `body` (string, required): Konten template
- `variables` (JSON string): Variables dalam format JSON
- `metadatas` (JSON string): Metadata dalam format JSON
- `is_active` (boolean): Status aktif template
- `created_by` (string): Username pembuat
- `files` (array of files): File attachment yang akan diupload

**Response**: Template object dengan field `attachments` berisi array of:
```json
{
  "filename": "document.pdf",
  "url": "https://minio.example.com/bucket/document.pdf",
  "size": 123456,
  "content_type": "application/pdf"
}
```

### PUT `/api/v1/templates/update/{template_id}`
**Content-Type**: `multipart/form-data`

**Fields**: (semua optional)
- `name` (string): Nama template
- `channel` (string): Channel
- `subject` (string): Subject
- `body` (string): Konten
- `variables` (JSON string): Variables
- `metadatas` (JSON string): Metadata
- `is_active` (boolean): Status
- `files` (array of files): File attachment baru
- `keep_existing_attachments` (boolean): Apakah tetap menyimpan attachment lama

## Format File yang Didukung

Backend mendukung berbagai format file attachment:
- PDF
- Microsoft Word (.doc, .docx)
- Microsoft Excel (.xls, .xlsx)
- Images (JPG, PNG, GIF, SVG, WebP)
- Dan format dokumen lainnya

## Batasan
- Maksimal ukuran file: 10MB per file
- File disimpan di MinIO storage
- URL attachment bersifat public (dapat diakses siapa saja yang memiliki link)

## Cara Menggunakan

### Membuat Template dengan Attachment
1. Buka halaman "Create Template"
2. Isi form template (name, channel, subject, body, dll)
3. Klik area upload atau drag & drop file ke kotak "Attachments"
4. File yang dipilih akan muncul di list "New Files"
5. Hapus file jika salah dengan klik tombol "Remove"
6. Klik "Save Template" untuk menyimpan

### Edit Template dengan Attachment
1. Buka template yang ingin diedit
2. "Existing Attachments" akan muncul jika template memiliki attachment
3. Upload file baru jika diperlukan
4. Hapus existing attachment jika ingin menghapus
5. Klik "Save Template"
6. Jika ada existing attachments yang tidak dihapus, `keep_existing_attachments` akan di-set `true`

### Melihat Attachment di List
- Kolom "Attachments" menampilkan jumlah file untuk setiap template
- Icon 📎 menunjukkan template memiliki attachment
- "No files" untuk template tanpa attachment

## Testing

### Test Create Template dengan Attachment
```bash
# Start development server
npm run dev

# 1. Buka http://localhost:3000
# 2. Login dengan admin/admin123
# 3. Klik "Create Template"
# 4. Isi form dan upload file
# 5. Verify file terkirim ke backend
```

### Test Edit Template dengan Attachment
```bash
# 1. Buka template yang sudah ada
# 2. Upload file baru atau hapus existing
# 3. Save dan verify perubahan
```

## Catatan Penting

1. **File tidak disimpan di frontend**: File langsung dikirim ke backend saat submit
2. **Existing attachments**: Berasal dari database dan disimpan di MinIO
3. **Content-Type**: Harus menggunakan `multipart/form-data` untuk upload file
4. **JSON fields**: Variables dan metadatas harus di-stringify sebelum dikirim via FormData
5. **Error handling**: Sudah ada alert untuk error validasi JSON dan error upload

## Future Improvements

- Preview file sebelum upload
- Drag & drop file upload
- Progress bar saat upload file besar
- Validasi ukuran dan tipe file di frontend
- Batch delete attachments
- Download semua attachments sebagai ZIP
