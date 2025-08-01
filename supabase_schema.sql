-- ==========================================
-- PLATFORM ASISTENSI JURNAL MUHAMMADIYAH (AJM)
-- DATABASE SCHEMA FOR SUPABASE POSTGRESQL
-- ==========================================

-- ===== STEP 1: CREATE ENUMS FIRST =====

CREATE TYPE user_role_enum AS ENUM ('super_admin', 'admin_kampus', 'user', 'reviewer');
CREATE TYPE journal_status_enum AS ENUM ('active', 'inactive', 'under_review', 'suspended');
CREATE TYPE journal_role_enum AS ENUM ('manager', 'editor', 'assistant');
CREATE TYPE assessment_scoring_enum AS ENUM ('numeric', 'percentage', 'boolean', 'scale');
CREATE TYPE assessment_status_enum AS ENUM ('draft', 'submitted', 'reviewed', 'approved');
CREATE TYPE development_type_enum AS ENUM ('accreditation', 'indexing', 'quality_improvement', 'technical_support');
CREATE TYPE development_priority_enum AS ENUM ('low', 'medium', 'high', 'urgent');
CREATE TYPE development_status_enum AS ENUM ('submitted', 'assigned', 'in_progress', 'completed', 'rejected');
CREATE TYPE support_category_enum AS ENUM ('technical', 'account', 'assessment', 'general');
CREATE TYPE support_priority_enum AS ENUM ('low', 'medium', 'high', 'urgent');
CREATE TYPE support_status_enum AS ENUM ('open', 'assigned', 'in_progress', 'resolved', 'closed');
CREATE TYPE resource_category_enum AS ENUM ('guidelines', 'templates', 'tutorials', 'best_practices', 'regulations');
CREATE TYPE resource_type_enum AS ENUM ('document', 'video', 'article', 'webinar', 'tool');

-- ===== STEP 2: CREATE TABLES =====

-- 1. Universities (PTM) - Create first as it's referenced by profiles
CREATE TABLE universities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  short_name text NOT NULL,
  address text,
  phone text,
  email text,
  website text,
  logo_url text,
  rector_name text,
  established_year integer,
  accreditation text,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- 2. Subject Areas (Bidang Ilmu Master)
CREATE TABLE subject_areas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  name text NOT NULL,
  description text,
  parent_id uuid REFERENCES subject_areas,
  level integer DEFAULT 1,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- 3. Profiles (extends Supabase auth.users)
CREATE TABLE profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users NOT NULL,
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  phone text,
  avatar_url text,
  role user_role_enum NOT NULL DEFAULT 'user',
  university_id uuid REFERENCES universities,
  position text,
  department text,
  degree text,
  expertise text[],
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- 4. Journals
CREATE TABLE journals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  issn_print text,
  issn_online text,
  description text,
  cover_image_url text,
  university_id uuid REFERENCES universities NOT NULL,
  subject_area_id uuid REFERENCES subject_areas,
  editor_in_chief_id uuid REFERENCES profiles,
  website_url text,
  email text,
  frequency_per_year integer,
  first_published_year integer,
  language text[] DEFAULT ARRAY['Indonesian'],
  sinta_rank integer CHECK (sinta_rank >= 1 AND sinta_rank <= 6),
  scopus_indexed boolean DEFAULT false,
  wos_indexed boolean DEFAULT false,
  doaj_indexed boolean DEFAULT false,
  current_assessment_score numeric(5,2),
  last_assessment_date timestamp with time zone,
  status journal_status_enum DEFAULT 'active',
  is_open_access boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- 5. Journal Managers (Many-to-Many relationship)
CREATE TABLE journal_managers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  journal_id uuid REFERENCES journals NOT NULL,
  user_id uuid REFERENCES profiles NOT NULL,
  role journal_role_enum DEFAULT 'manager',
  assigned_at timestamp with time zone DEFAULT now(),
  assigned_by uuid REFERENCES profiles,
  is_active boolean DEFAULT true,
  UNIQUE(journal_id, user_id)
);

-- 6. Assessment Elements (Borang Indikator)
CREATE TABLE assessment_elements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  title text NOT NULL,
  description text,
  parent_id uuid REFERENCES assessment_elements,
  level integer DEFAULT 1, -- 1: Unsur, 2: Sub-Unsur, 3: Indikator
  weight numeric(5,2) DEFAULT 0,
  scoring_method assessment_scoring_enum DEFAULT 'numeric',
  max_score numeric(5,2) DEFAULT 100,
  order_index integer,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- 7. Journal Assessments
CREATE TABLE journal_assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  journal_id uuid REFERENCES journals NOT NULL,
  assessment_element_id uuid REFERENCES assessment_elements NOT NULL,
  score numeric(5,2),
  evidence_description text,
  evidence_files text[], -- Array of file URLs from Supabase Storage
  comments text,
  assessed_by uuid REFERENCES profiles,
  assessed_at timestamp with time zone DEFAULT now(),
  status assessment_status_enum DEFAULT 'draft',
  UNIQUE(journal_id, assessment_element_id)
);

-- 8. Reviewers
CREATE TABLE reviewers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles NOT NULL,
  university_id uuid REFERENCES universities,
  specialization text[],
  experience_years integer,
  certification text[],
  max_concurrent_reviews integer DEFAULT 5,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  UNIQUE(user_id, university_id)
);

-- 9. Development Submissions (Pembinaan)
CREATE TABLE development_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  journal_id uuid REFERENCES journals NOT NULL,
  submitted_by uuid REFERENCES profiles NOT NULL,
  type development_type_enum NOT NULL,
  title text NOT NULL,
  description text,
  priority development_priority_enum DEFAULT 'medium',
  status development_status_enum DEFAULT 'submitted',
  assigned_reviewer_id uuid REFERENCES reviewers,
  assigned_at timestamp with time zone,
  target_completion_date timestamp with time zone,
  completed_at timestamp with time zone,
  feedback text,
  attachments text[], -- File URLs
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- 10. Support Tickets
CREATE TABLE support_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_number text UNIQUE NOT NULL,
  submitted_by uuid REFERENCES profiles NOT NULL,
  category support_category_enum NOT NULL,
  subject text NOT NULL,
  description text NOT NULL,
  priority support_priority_enum DEFAULT 'medium',
  status support_status_enum DEFAULT 'open',
  assigned_to uuid REFERENCES profiles,
  assigned_at timestamp with time zone,
  resolved_at timestamp with time zone,
  attachments text[],
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- 11. Support Responses
CREATE TABLE support_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id uuid REFERENCES support_tickets NOT NULL,
  responder_id uuid REFERENCES profiles NOT NULL,
  message text NOT NULL,
  attachments text[],
  is_internal boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now()
);

-- 12. Resources (Materi Pembinaan)
CREATE TABLE resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  category resource_category_enum NOT NULL,
  content_type resource_type_enum NOT NULL,
  file_url text, -- For documents, videos, etc.
  content text, -- For articles, HTML content
  thumbnail_url text,
  tags text[],
  target_audience user_role_enum[] DEFAULT ARRAY['user'::user_role_enum],
  uploaded_by uuid REFERENCES profiles NOT NULL,
  download_count integer DEFAULT 0,
  view_count integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  is_published boolean DEFAULT false,
  published_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- 13. Activity Logs
CREATE TABLE activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles,
  action text NOT NULL,
  resource_type text,
  resource_id uuid,
  old_values jsonb,
  new_values jsonb,
  ip_address inet,
  user_agent text,
  created_at timestamp with time zone DEFAULT now()
);

-- ===== STEP 3: CREATE INDEXES FOR PERFORMANCE =====

CREATE INDEX idx_profiles_user_id ON profiles(user_id);
CREATE INDEX idx_profiles_university_id ON profiles(university_id);
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_journals_university_id ON journals(university_id);
CREATE INDEX idx_journals_sinta_rank ON journals(sinta_rank);
CREATE INDEX idx_journals_status ON journals(status);
CREATE INDEX idx_journal_managers_journal_id ON journal_managers(journal_id);
CREATE INDEX idx_journal_managers_user_id ON journal_managers(user_id);
CREATE INDEX idx_journal_assessments_journal_id ON journal_assessments(journal_id);
CREATE INDEX idx_development_submissions_journal_id ON development_submissions(journal_id);
CREATE INDEX idx_development_submissions_status ON development_submissions(status);
CREATE INDEX idx_support_tickets_submitted_by ON support_tickets(submitted_by);
CREATE INDEX idx_support_tickets_status ON support_tickets(status);
CREATE INDEX idx_resources_category ON resources(category);
CREATE INDEX idx_resources_published ON resources(is_published);

-- ===== STEP 4: ENABLE ROW LEVEL SECURITY =====

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE universities ENABLE ROW LEVEL SECURITY;
ALTER TABLE subject_areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE journals ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_managers ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessment_elements ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviewers ENABLE ROW LEVEL SECURITY;
ALTER TABLE development_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- ===== STEP 5: CREATE RLS POLICIES =====

-- Profiles Policies
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Super admins can view all profiles" ON profiles FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'super_admin')
);
CREATE POLICY "Admin kampus can view university profiles" ON profiles FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM profiles p 
    WHERE p.user_id = auth.uid() 
    AND p.role = 'admin_kampus' 
    AND p.university_id = profiles.university_id
  )
);

-- Universities Policies
CREATE POLICY "Everyone can view active universities" ON universities FOR SELECT USING (is_active = true);
CREATE POLICY "Super admins can manage universities" ON universities FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'super_admin')
);

-- Subject Areas Policies
CREATE POLICY "Everyone can view active subject areas" ON subject_areas FOR SELECT USING (is_active = true);
CREATE POLICY "Super admins can manage subject areas" ON subject_areas FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'super_admin')
);

-- Journals Policies
CREATE POLICY "Users can view published journals" ON journals FOR SELECT USING (status = 'active');
CREATE POLICY "Journal managers can manage their journals" ON journals FOR ALL USING (
  EXISTS (
    SELECT 1 FROM journal_managers jm 
    JOIN profiles p ON p.id = jm.user_id 
    WHERE p.user_id = auth.uid() AND jm.journal_id = journals.id AND jm.is_active = true
  )
);
CREATE POLICY "Admin kampus can view university journals" ON journals FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM profiles p 
    WHERE p.user_id = auth.uid() 
    AND p.role = 'admin_kampus' 
    AND p.university_id = journals.university_id
  )
);
CREATE POLICY "Super admins can manage all journals" ON journals FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'super_admin')
);

-- Journal Managers Policies
CREATE POLICY "Users can view if they're journal managers" ON journal_managers FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND id = journal_managers.user_id)
);
CREATE POLICY "Admin kampus can manage university journal managers" ON journal_managers FOR ALL USING (
  EXISTS (
    SELECT 1 FROM profiles p 
    JOIN journals j ON j.university_id = p.university_id
    WHERE p.user_id = auth.uid() 
    AND p.role = 'admin_kampus' 
    AND j.id = journal_managers.journal_id
  )
);

-- Assessment Elements Policies
CREATE POLICY "Everyone can view assessment elements" ON assessment_elements FOR SELECT USING (is_active = true);
CREATE POLICY "Super admins can manage assessment elements" ON assessment_elements FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'super_admin')
);

-- Journal Assessments Policies
CREATE POLICY "Journal managers can manage assessments" ON journal_assessments FOR ALL USING (
  EXISTS (
    SELECT 1 FROM journal_managers jm 
    JOIN profiles p ON p.id = jm.user_id 
    WHERE p.user_id = auth.uid() 
    AND jm.journal_id = journal_assessments.journal_id 
    AND jm.is_active = true
  )
);
CREATE POLICY "Reviewers can view assigned assessments" ON journal_assessments FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM development_submissions ds
    JOIN reviewers r ON r.id = ds.assigned_reviewer_id
    JOIN profiles p ON p.id = r.user_id
    WHERE p.user_id = auth.uid() AND ds.journal_id = journal_assessments.journal_id
  )
);

-- Reviewers Policies
CREATE POLICY "Users can view own reviewer profile" ON reviewers FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND id = reviewers.user_id)
);
CREATE POLICY "Super admins can manage reviewers" ON reviewers FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'super_admin')
);

-- Development Submissions Policies
CREATE POLICY "Users can view own submissions" ON development_submissions FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND id = development_submissions.submitted_by)
);
CREATE POLICY "Journal managers can submit for their journals" ON development_submissions FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM journal_managers jm 
    JOIN profiles p ON p.id = jm.user_id 
    WHERE p.user_id = auth.uid() 
    AND jm.journal_id = development_submissions.journal_id 
    AND jm.is_active = true
  )
);
CREATE POLICY "Reviewers can view assigned submissions" ON development_submissions FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM reviewers r
    JOIN profiles p ON p.id = r.user_id
    WHERE p.user_id = auth.uid() AND r.id = development_submissions.assigned_reviewer_id
  )
);

-- Support Tickets Policies
CREATE POLICY "Users can view own tickets" ON support_tickets FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND id = support_tickets.submitted_by)
);
CREATE POLICY "Users can create tickets" ON support_tickets FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND id = support_tickets.submitted_by)
);
CREATE POLICY "Admins can view and manage tickets" ON support_tickets FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role IN ('super_admin', 'admin_kampus'))
);

-- Support Responses Policies
CREATE POLICY "Users can view responses to their tickets" ON support_responses FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM support_tickets st
    JOIN profiles p ON p.id = st.submitted_by
    WHERE p.user_id = auth.uid() AND st.id = support_responses.ticket_id
  )
);
CREATE POLICY "Admins can manage responses" ON support_responses FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role IN ('super_admin', 'admin_kampus'))
);

-- Resources Policies
CREATE POLICY "Everyone can view published resources" ON resources FOR SELECT USING (is_published = true);
CREATE POLICY "Admins can manage resources" ON resources FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role IN ('super_admin', 'admin_kampus'))
);

-- Activity Logs Policies
CREATE POLICY "Users can view own activity logs" ON activity_logs FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND id = activity_logs.user_id)
);
CREATE POLICY "Super admins can view all activity logs" ON activity_logs FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'super_admin')
);

-- ===== STEP 6: CREATE FUNCTIONS FOR AUTOMATIC PROFILE CREATION =====

-- Function to automatically create profile when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (user_id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email)
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call the function when a new user is created
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Function to handle updated_at timestamps
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add updated_at triggers to all tables
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE PROCEDURE handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON universities FOR EACH ROW EXECUTE PROCEDURE handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON subject_areas FOR EACH ROW EXECUTE PROCEDURE handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON journals FOR EACH ROW EXECUTE PROCEDURE handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON assessment_elements FOR EACH ROW EXECUTE PROCEDURE handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON resources FOR EACH ROW EXECUTE PROCEDURE handle_updated_at();

-- ===== STEP 7: INSERT SAMPLE DATA =====

-- Insert sample universities
INSERT INTO universities (name, short_name, city, province, is_active) VALUES
('Universitas Ahmad Dahlan', 'UAD', 'Yogyakarta', 'DI Yogyakarta', true),
('Universitas Muhammadiyah Yogyakarta', 'UMY', 'Yogyakarta', 'DI Yogyakarta', true),
('Universitas Muhammadiyah Surakarta', 'UMS', 'Surakarta', 'Jawa Tengah', true),
('Universitas Muhammadiyah Malang', 'UMM', 'Malang', 'Jawa Timur', true),
('Universitas Muhammadiyah Jakarta', 'UMJ', 'Jakarta', 'DKI Jakarta', true);

-- Insert sample subject areas
INSERT INTO subject_areas (code, name, description, level) VALUES
('01', 'Pendidikan', 'Bidang ilmu pendidikan dan pengajaran', 1),
('02', 'Humaniora', 'Bidang ilmu humaniora dan budaya', 1),
('03', 'Sosial', 'Bidang ilmu sosial dan politik', 1),
('04', 'Teknologi', 'Bidang ilmu teknologi dan rekayasa', 1),
('05', 'Kesehatan', 'Bidang ilmu kesehatan dan kedokteran', 1),
('06', 'Pertanian', 'Bidang ilmu pertanian dan kehutanan', 1);

-- Insert assessment elements (simplified structure)
INSERT INTO assessment_elements (code, title, description, level, weight, max_score, order_index) VALUES
('A', 'Unsur Kelayakan', 'Kelayakan jurnal secara umum', 1, 25.00, 100, 1),
('B', 'Unsur Kualitas Karya Ilmiah', 'Kualitas artikel dan konten ilmiah', 1, 35.00, 100, 2),
('C', 'Unsur Pengelolaan Jurnal', 'Tata kelola dan manajemen jurnal', 1, 25.00, 100, 3),
('D', 'Unsur Penyebarluasan', 'Distribusi dan aksesibilitas jurnal', 1, 15.00, 100, 4);

-- The database is now ready for the AJM platform!
