-- ==========================================
-- STEP 3: CREATE ADDITIONAL TABLES
-- Run this after core tables are created
-- ==========================================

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
