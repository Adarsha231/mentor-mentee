/*
  # Fix User Profiles RLS Policies

  1. Issues Fixed
    - Removed infinite recursion in admin read policy
    - Simplified policy logic to be more efficient
    - Fixed UPDATE policy to prevent recursion
  
  2. New Policy Structure
    - SELECT: Users can only read their own profile
    - INSERT: Users can create their own profile on signup
    - UPDATE: Users can update their own profile
*/

DROP POLICY IF EXISTS "Users can read own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;
DROP POLICY IF EXISTS "Anyone can insert their profile on signup" ON user_profiles;
DROP POLICY IF EXISTS "Admins can read all profiles" ON user_profiles;
DROP POLICY IF EXISTS "Admins can update all profiles" ON user_profiles;

CREATE POLICY "Users can read own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);