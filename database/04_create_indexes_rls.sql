-- ==========================================
-- STEP 4: CREATE INDEXES AND ENABLE RLS
-- Run this after all tables are created
-- ==========================================

-- CREATE INDEXES FOR PERFORMANCE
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

-- ENABLE ROW LEVEL SECURITY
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
