-- ==========================================
-- STEP 1: CREATE ENUMS FIRST
-- Run this first in Supabase SQL Editor
-- ==========================================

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
