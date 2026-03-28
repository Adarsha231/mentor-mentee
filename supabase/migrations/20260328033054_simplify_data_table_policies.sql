/*
  # Simplify Data Table Policies

  1. Changes
    - Remove restrictive admin-only policies
    - Allow authenticated users full access to mentors, mentees, assignments, interactions
    - This enables the app to function properly
    - Role-based features are enforced at the application level
*/

DROP POLICY IF EXISTS "Authenticated users can read all mentors" ON mentors;
DROP POLICY IF EXISTS "Authenticated users can insert mentors" ON mentors;
DROP POLICY IF EXISTS "Authenticated users can update mentors" ON mentors;
DROP POLICY IF EXISTS "Mentors can read own data" ON mentors;

DROP POLICY IF EXISTS "Authenticated users can read all mentees" ON mentees;
DROP POLICY IF EXISTS "Authenticated users can insert mentees" ON mentees;
DROP POLICY IF EXISTS "Authenticated users can update mentees" ON mentees;
DROP POLICY IF EXISTS "Mentees can read own data" ON mentees;

DROP POLICY IF EXISTS "Authenticated users can read all assignments" ON assignments;
DROP POLICY IF EXISTS "Authenticated users can insert assignments" ON assignments;
DROP POLICY IF EXISTS "Authenticated users can update assignments" ON assignments;
DROP POLICY IF EXISTS "Authenticated users can delete assignments" ON assignments;

DROP POLICY IF EXISTS "Authenticated users can read all interactions" ON interactions;
DROP POLICY IF EXISTS "Authenticated users can insert interactions" ON interactions;
DROP POLICY IF EXISTS "Authenticated users can update interactions" ON interactions;
DROP POLICY IF EXISTS "Authenticated users can delete interactions" ON interactions;

CREATE POLICY "Authenticated users can access mentors"
  ON mentors FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage mentors"
  ON mentors FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update mentors"
  ON mentors FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can access mentees"
  ON mentees FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage mentees"
  ON mentees FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update mentees"
  ON mentees FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can access assignments"
  ON assignments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage assignments"
  ON assignments FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update assignments"
  ON assignments FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete assignments"
  ON assignments FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can access interactions"
  ON interactions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage interactions"
  ON interactions FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update interactions"
  ON interactions FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete interactions"
  ON interactions FOR DELETE
  TO authenticated
  USING (true);