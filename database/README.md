# 🗄️ Database Setup Guide - Platform AJM

## 📋 Overview
Panduan ini menjelaskan cara setup database PostgreSQL untuk Platform Asistensi Jurnal Muhammadiyah (AJM) menggunakan Supabase.

## 🚀 Quick Setup

### 1. Persiapan Supabase Project
1. Buka [Supabase Dashboard](https://supabase.com/dashboard)
2. Create new project atau gunakan project yang sudah ada
3. Catat `Project URL` dan `anon public key`
4. Update file `.env.local` dengan kredensial Supabase Anda

### 2. Eksekusi Database Schema
Jalankan file SQL berikut **secara berurutan** di Supabase SQL Editor:

#### ✅ Step 1: Create ENUMs
```sql
-- Jalankan file: database/01_create_enums.sql
```
File ini membuat semua ENUM types yang diperlukan untuk tabel.

#### ✅ Step 2: Create Core Tables  
```sql
-- Jalankan file: database/02_create_core_tables.sql
```
Membuat tabel inti: universities, subject_areas, profiles, dan journals.

#### ✅ Step 3: Create Additional Tables
```sql
-- Jalankan file: database/03_create_additional_tables.sql
```
Membuat tabel pendukung: assessments, development_submissions, support_tickets, dll.

#### ✅ Step 4: Create Indexes & Enable RLS
```sql
-- Jalankan file: database/04_create_indexes_rls.sql
```
Membuat indexes untuk performa dan mengaktifkan Row Level Security.

#### ✅ Step 5: Create RLS Policies
```sql
-- Jalankan file: database/05_create_rls_policies.sql
```
Membuat policies untuk keamanan data berbasis role.

#### ✅ Step 6: Create Functions & Triggers
```sql
-- Jalankan file: database/06_create_functions_triggers.sql
```
Membuat functions dan triggers untuk otomasi (auto profile creation, updated_at timestamps).

#### ✅ Step 7: Insert Sample Data
```sql
-- Jalankan file: database/07_insert_sample_data.sql
```
Memasukkan data awal: universitas, bidang ilmu, elemen asesmen, dan resources.

## 🔧 Configuration

### Environment Variables
Update `.env.local` dengan kredensial Supabase Anda:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3001
```

### Authentication Setup
1. Di Supabase Dashboard → Authentication → Providers
2. Enable Google dan GitHub OAuth
3. Configure redirect URLs:
   - Development: `http://localhost:3001/auth/callback`
   - Production: `https://your-domain.com/auth/callback`

### Storage Setup
1. Di Supabase Dashboard → Storage
2. Buat buckets berikut:
   - `journal-covers` (public)
   - `assessment-files` (authenticated)
   - `development-submissions` (authenticated)
   - `resources` (public)

## 📊 Database Schema Overview

### Core Tables
- **universities**: Data Perguruan Tinggi Muhammadiyah
- **profiles**: Profile pengguna (extends auth.users)
- **journals**: Data jurnal ilmiah
- **subject_areas**: Bidang ilmu/kategori jurnal

### Assessment System
- **assessment_elements**: Elemen penilaian (borang SINTA)
- **journal_assessments**: Hasil asesmen jurnal
- **reviewers**: Data reviewer/penilai

### Development System
- **development_submissions**: Pengajuan pembinaan
- **journal_managers**: Pengelola jurnal

### Support System
- **support_tickets**: Tiket bantuan
- **support_responses**: Respon tiket
- **resources**: Materi pembinaan

### Activity Tracking
- **activity_logs**: Log aktivitas sistem

## 🔒 Security Features

### Row Level Security (RLS)
Semua tabel menggunakan RLS dengan policies:
- **User**: Hanya bisa akses data sendiri
- **Admin Kampus**: Akses data universitas sendiri
- **Super Admin**: Akses penuh
- **Reviewer**: Akses asesmen yang ditugaskan

### Role-based Access
4 Role utama:
1. `super_admin`: Akses penuh sistem
2. `admin_kampus`: Mengelola data universitas
3. `user`: Mengelola jurnal sendiri
4. `reviewer`: Melakukan asesmen

## 🔄 Auto Features

### Auto Profile Creation
- Profile otomatis dibuat saat user baru register
- Mengambil data dari OAuth provider (Google/GitHub)

### Auto Timestamps
- `created_at` dan `updated_at` otomatis dikelola
- Trigger untuk update `updated_at` saat data berubah

## 📈 Performance

### Indexes
Indexes dioptimalkan untuk:
- Pencarian berdasarkan role dan university
- Filter jurnal berdasarkan status dan ranking
- Query assessment dan development submissions
- Pencarian support tickets

### Query Optimization
- Menggunakan UUID sebagai primary key
- Foreign key constraints untuk integritas data
- Indexes pada kolom yang sering di-query

## 🧪 Testing

### Sample Data
File `07_insert_sample_data.sql` menyediakan:
- 5 universitas Muhammadiyah
- 18 bidang ilmu dengan sub-kategori
- Elemen asesmen SINTA
- Template resources

### Development
```bash
# Jalankan development server
npm run dev

# Akses aplikasi di http://localhost:3001
```

## 🆘 Troubleshooting

### Common Issues

1. **ENUM Type Error**
   ```
   ERROR: type "user_role_enum" does not exist
   ```
   **Solusi**: Pastikan menjalankan `01_create_enums.sql` terlebih dahulu.

2. **Default Array Type Error**
   ```
   ERROR: column is of type enum[] but default expression is of type text[]
   ```
   **Solusi**: Sudah diperbaiki dengan casting `ARRAY['user'::user_role_enum]`.

3. **Foreign Key Error**
   ```
   ERROR: relation "table_name" does not exist
   ```
   **Solusi**: Pastikan menjalankan files secara berurutan (01 → 07).

4. **RLS Policy Error**
   ```
   ERROR: policy already exists
   ```
   **Solusi**: Drop existing policies atau skip file jika sudah pernah dijalankan.

### Debug Tips
- Gunakan Supabase Table Editor untuk cek data
- Monitor queries di Supabase Logs
- Test RLS policies dengan different roles
- Cek Network tab untuk API errors

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [PostgreSQL Documentation](https://postgresql.org/docs/)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Next.js with Supabase](https://supabase.com/docs/guides/getting-started/tutorials/with-nextjs)

---

**Database ready! 🎉 Platform AJM siap digunakan.**
