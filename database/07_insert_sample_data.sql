-- ==========================================
-- STEP 7: INSERT SAMPLE DATA
-- Run this last to populate initial data
-- ==========================================

-- Insert sample universities
INSERT INTO universities (name, short_name, address, phone, email, website, rector_name, established_year, accreditation, is_active) VALUES
('Universitas Ahmad Dahlan', 'UAD', 'Jl. Prof. Dr. Soepomo, S.H., Warungboto, Umbulharjo, Yogyakarta 55164', '0274-379418', 'info@uad.ac.id', 'https://uad.ac.id', 'Prof. Dr. Muchlas, M.T.', 1960, 'A', true),
('Universitas Muhammadiyah Yogyakarta', 'UMY', 'Jl. Brawijaya, Tamantirto, Kasihan, Bantul, Yogyakarta 55183', '0274-387656', 'info@umy.ac.id', 'https://umy.ac.id', 'Dr. Gunawan Budiyanto, M.P.', 1981, 'A', true),
('Universitas Muhammadiyah Surakarta', 'UMS', 'Jl. A. Yani Tromol Pos 1 Pabelan, Kartasura, Surakarta 57102', '0271-717417', 'info@ums.ac.id', 'https://ums.ac.id', 'Prof. Dr. Sofyan Anif, M.Si.', 1981, 'A', true),
('Universitas Muhammadiyah Malang', 'UMM', 'Jl. Raya Tlogomas No. 246, Malang, Jawa Timur 65144', '0341-464318', 'info@umm.ac.id', 'https://umm.ac.id', 'Dr. Fauzan, M.Pd.', 1964, 'A', true),
('Universitas Muhammadiyah Jakarta', 'UMJ', 'Jl. Cempaka Putih Tengah XXVII, Jakarta Pusat 10510', '021-4256024', 'info@umj.ac.id', 'https://umj.ac.id', 'Dr. Ma''mun Murod Al-Barbasy, M.Si.', 1955, 'B', true);

-- Insert sample subject areas
INSERT INTO subject_areas (code, name, description, level, is_active) VALUES
('01', 'Pendidikan', 'Bidang ilmu pendidikan dan pengajaran', 1, true),
('01.01', 'Pendidikan Dasar', 'Pendidikan tingkat dasar dan menengah', 2, true),
('01.02', 'Pendidikan Tinggi', 'Pendidikan tingkat perguruan tinggi', 2, true),
('02', 'Humaniora', 'Bidang ilmu humaniora dan budaya', 1, true),
('02.01', 'Bahasa dan Sastra', 'Ilmu bahasa, sastra, dan linguistik', 2, true),
('02.02', 'Sejarah dan Budaya', 'Sejarah, arkeologi, dan budaya', 2, true),
('03', 'Sosial', 'Bidang ilmu sosial dan politik', 1, true),
('03.01', 'Ilmu Politik', 'Politik, pemerintahan, dan kebijakan publik', 2, true),
('03.02', 'Sosiologi', 'Masyarakat, komunitas, dan perubahan sosial', 2, true),
('04', 'Teknologi', 'Bidang ilmu teknologi dan rekayasa', 1, true),
('04.01', 'Teknik Informatika', 'Komputer, software, dan sistem informasi', 2, true),
('04.02', 'Teknik Sipil', 'Konstruksi, infrastruktur, dan bangunan', 2, true),
('05', 'Kesehatan', 'Bidang ilmu kesehatan dan kedokteran', 1, true),
('05.01', 'Kedokteran', 'Ilmu kedokteran dan praktik medis', 2, true),
('05.02', 'Kesehatan Masyarakat', 'Epidemiologi, promosi kesehatan, dan kebijakan kesehatan', 2, true),
('06', 'Pertanian', 'Bidang ilmu pertanian dan kehutanan', 1, true),
('06.01', 'Agronomi', 'Tanaman pangan, hortikultura, dan perkebunan', 2, true),
('06.02', 'Peternakan', 'Ternak, produksi hewani, dan veteriner', 2, true);

-- Update parent_id for sub-categories
UPDATE subject_areas SET parent_id = (SELECT id FROM subject_areas WHERE code = '01') WHERE code LIKE '01.%';
UPDATE subject_areas SET parent_id = (SELECT id FROM subject_areas WHERE code = '02') WHERE code LIKE '02.%';
UPDATE subject_areas SET parent_id = (SELECT id FROM subject_areas WHERE code = '03') WHERE code LIKE '03.%';
UPDATE subject_areas SET parent_id = (SELECT id FROM subject_areas WHERE code = '04') WHERE code LIKE '04.%';
UPDATE subject_areas SET parent_id = (SELECT id FROM subject_areas WHERE code = '05') WHERE code LIKE '05.%';
UPDATE subject_areas SET parent_id = (SELECT id FROM subject_areas WHERE code = '06') WHERE code LIKE '06.%';

-- Insert assessment elements (simplified structure based on SINTA criteria)
INSERT INTO assessment_elements (code, title, description, level, weight, max_score, order_index, is_active) VALUES
-- Main Categories (Unsur)
('A', 'Kelayakan Jurnal', 'Penilaian kelayakan jurnal secara umum', 1, 25.00, 100, 1, true),
('B', 'Kualitas Karya Ilmiah', 'Penilaian kualitas artikel dan konten ilmiah', 1, 35.00, 100, 2, true),
('C', 'Pengelolaan Jurnal', 'Penilaian tata kelola dan manajemen jurnal', 1, 25.00, 100, 3, true),
('D', 'Penyebarluasan', 'Penilaian distribusi dan aksesibilitas jurnal', 1, 15.00, 100, 4, true),

-- Sub-categories for A (Kelayakan Jurnal)
('A.1', 'Legalitas Penerbitan', 'ISSN, izin terbit, dan legalitas lainnya', 2, 30.00, 100, 1, true),
('A.2', 'Editorial Board', 'Komposisi dan kualitas dewan editor', 2, 40.00, 100, 2, true),
('A.3', 'Peer Review', 'Sistem dan proses peer review', 2, 30.00, 100, 3, true),

-- Sub-categories for B (Kualitas Karya Ilmiah)
('B.1', 'Kesesuaian Scope', 'Kesesuaian artikel dengan fokus jurnal', 2, 20.00, 100, 1, true),
('B.2', 'Kualitas Artikel', 'Metodologi, analisis, dan kontribusi ilmiah', 2, 50.00, 100, 2, true),
('B.3', 'Afiliasi Penulis', 'Keragaman institusi dan internasionalisasi', 2, 30.00, 100, 3, true),

-- Sub-categories for C (Pengelolaan Jurnal)
('C.1', 'Ketepatan Waktu', 'Konsistensi jadwal terbit', 2, 25.00, 100, 1, true),
('C.2', 'Tata Kelola', 'Sistem editorial dan manajemen jurnal', 2, 35.00, 100, 2, true),
('C.3', 'Bahasa dan Format', 'Kualitas bahasa dan konsistensi format', 2, 40.00, 100, 3, true),

-- Sub-categories for D (Penyebarluasan)
('D.1', 'Akses Online', 'Website jurnal dan aksesibilitas online', 2, 40.00, 100, 1, true),
('D.2', 'Indeksasi', 'Indeksasi di database nasional dan internasional', 2, 60.00, 100, 2, true);

-- Update parent_id for sub-categories
UPDATE assessment_elements SET parent_id = (SELECT id FROM assessment_elements WHERE code = 'A') WHERE code LIKE 'A.%';
UPDATE assessment_elements SET parent_id = (SELECT id FROM assessment_elements WHERE code = 'B') WHERE code LIKE 'B.%';
UPDATE assessment_elements SET parent_id = (SELECT id FROM assessment_elements WHERE code = 'C') WHERE code LIKE 'C.%';
UPDATE assessment_elements SET parent_id = (SELECT id FROM assessment_elements WHERE code = 'D') WHERE code LIKE 'D.%';

-- Insert sample admin profile first (this will be created when super admin signs up)
-- Note: In production, this would be created automatically via auth triggers
INSERT INTO profiles (id, email, full_name, role, is_active) VALUES
('00000000-0000-0000-0000-000000000001', 'admin@jurnal-mu.com', 'Super Admin', 'super_admin'::user_role_enum, true);

-- Insert some sample resources
INSERT INTO resources (title, description, category, content_type, content, tags, target_audience, uploaded_by, is_published, published_at) VALUES
('Panduan Pengelolaan Jurnal Ilmiah', 'Panduan lengkap untuk mengelola jurnal ilmiah sesuai standar nasional dan internasional', 'guidelines', 'document', '<h1>Panduan Pengelolaan Jurnal Ilmiah</h1><p>Dokumen ini berisi panduan lengkap...</p>', ARRAY['panduan', 'jurnal', 'pengelolaan'], ARRAY['user'::user_role_enum, 'admin_kampus'::user_role_enum], '00000000-0000-0000-0000-000000000001', true, now()),
('Template Borang Asesmen SINTA', 'Template borang untuk pengajuan asesmen jurnal ke SINTA', 'templates', 'document', '<h1>Template Borang Asesmen</h1><p>Template ini dapat digunakan...</p>', ARRAY['template', 'sinta', 'asesmen'], ARRAY['user'::user_role_enum], '00000000-0000-0000-0000-000000000001', true, now()),
('Best Practice Peer Review', 'Praktik terbaik dalam menjalankan sistem peer review', 'best_practices', 'article', '<h1>Best Practice Peer Review</h1><p>Artikel ini membahas...</p>', ARRAY['peer-review', 'best-practice'], ARRAY['user'::user_role_enum, 'reviewer'::user_role_enum], '00000000-0000-0000-0000-000000000001', true, now());
