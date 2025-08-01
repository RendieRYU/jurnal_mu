-- ==========================================
-- STEP 2: CREATE CORE TABLES
-- Run this after enums are created
-- ==========================================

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
