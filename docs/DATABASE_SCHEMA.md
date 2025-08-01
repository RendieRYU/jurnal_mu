# 🏗️ ARSITEKTUR PLATFORM ASISTENSI JURNAL MUHAMMADIYAH (AJM)

## 📋 1. DESAIN SKEMA DATABASE SUPABASE

### Core Tables

```sql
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

-- 3. Subject Areas (Bidang Ilmu Master)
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

-- ===== JOURNAL MANAGEMENT =====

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

-- ===== ASSESSMENT SYSTEM =====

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

-- ===== REVIEWER SYSTEM =====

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

-- ===== DEVELOPMENT & SUPPORT SYSTEM =====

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

-- ===== RESOURCES & CONTENT =====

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
  target_audience user_role_enum[] DEFAULT ARRAY['user'],
  uploaded_by uuid REFERENCES profiles NOT NULL,
  download_count integer DEFAULT 0,
  view_count integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  is_published boolean DEFAULT false,
  published_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- ===== ENUMS =====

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

-- ===== AUDIT & LOGGING =====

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

-- ===== INDEXES FOR PERFORMANCE =====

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
```

## 🔐 2. ROW LEVEL SECURITY (RLS) POLICIES

```sql
-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE universities ENABLE ROW LEVEL SECURITY;
ALTER TABLE journals ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_managers ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviewers ENABLE ROW LEVEL SECURITY;
ALTER TABLE development_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;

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

-- Resources Policies
CREATE POLICY "Everyone can view published resources" ON resources FOR SELECT USING (is_published = true);
CREATE POLICY "Admins can manage resources" ON resources FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role IN ('super_admin', 'admin_kampus'))
);
```
