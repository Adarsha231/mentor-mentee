/*
  # Create Base Schema for Mentor-Mentee Management

  1. New Tables
    - `mentors`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text, unique)
      - `specialization` (text)
      - `user_id` (uuid, nullable, references auth.users)
      - `created_at` (timestamptz)
    
    - `mentees`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text, unique)
      - `interests` (text)
      - `user_id` (uuid, nullable, references auth.users)
      - `created_at` (timestamptz)
    
    - `assignments`
      - `id` (uuid, primary key)
      - `mentor_id` (uuid, references mentors)
      - `mentee_id` (uuid, references mentees)
      - `status` (text)
      - `assigned_date` (timestamptz)
      - `created_at` (timestamptz)
    
    - `interactions`
      - `id` (uuid, primary key)
      - `assignment_id` (uuid, references assignments)
      - `interaction_date` (date)
      - `interaction_type` (text)
      - `notes` (text)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
*/

-- Create mentors table
CREATE TABLE IF NOT EXISTS mentors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  specialization text NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

-- Create mentees table
CREATE TABLE IF NOT EXISTS mentees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  interests text NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

-- Create assignments table
CREATE TABLE IF NOT EXISTS assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mentor_id uuid REFERENCES mentors(id) ON DELETE CASCADE NOT NULL,
  mentee_id uuid REFERENCES mentees(id) ON DELETE CASCADE NOT NULL,
  status text DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'completed')),
  assigned_date timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create interactions table
CREATE TABLE IF NOT EXISTS interactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  assignment_id uuid REFERENCES assignments(id) ON DELETE CASCADE NOT NULL,
  interaction_date date NOT NULL,
  interaction_type text NOT NULL CHECK (interaction_type IN ('meeting', 'call', 'email', 'workshop')),
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE mentors ENABLE ROW LEVEL SECURITY;
ALTER TABLE mentees ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE interactions ENABLE ROW LEVEL SECURITY;

-- Mentors policies
CREATE POLICY "Authenticated users can read all mentors"
  ON mentors FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert mentors"
  ON mentors FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update mentors"
  ON mentors FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Mentees policies
CREATE POLICY "Authenticated users can read all mentees"
  ON mentees FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert mentees"
  ON mentees FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update mentees"
  ON mentees FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Assignments policies
CREATE POLICY "Authenticated users can read all assignments"
  ON assignments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert assignments"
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

-- Interactions policies
CREATE POLICY "Authenticated users can read all interactions"
  ON interactions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert interactions"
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