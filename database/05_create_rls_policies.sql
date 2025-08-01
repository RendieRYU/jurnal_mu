-- ==========================================
-- STEP 5: CREATE RLS POLICIES
-- Run this after enabling RLS
-- ==========================================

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
