/*
  # Automatic Job Applier Database Schema

  1. New Tables
    - `profiles` - User profile information and resume data
      - `id` (uuid, primary key, references auth.users)
      - `full_name` (text)
      - `email` (text)
      - `phone` (text)
      - `location` (text)
      - `resume_url` (text)
      - `skills` (text array)
      - `experience_years` (integer)
      - `preferred_roles` (text array)
      - `preferred_locations` (text array)
      - `salary_min` (integer)
      - `salary_max` (integer)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `jobs` - Scraped job postings
      - `id` (uuid, primary key)
      - `title` (text)
      - `company` (text)
      - `location` (text)
      - `description` (text)
      - `requirements` (text)
      - `salary_min` (integer)
      - `salary_max` (integer)
      - `job_type` (text)
      - `source_url` (text)
      - `source_platform` (text)
      - `posted_date` (timestamp)
      - `scraped_at` (timestamp)
      - `is_active` (boolean)

    - `job_matches` - AI-generated job-resume matches
      - `id` (uuid, primary key)
      - `profile_id` (uuid, references profiles)
      - `job_id` (uuid, references jobs)
      - `fit_score` (integer, 0-100)
      - `match_reasons` (text array)
      - `missing_skills` (text array)
      - `ai_analysis` (text)
      - `created_at` (timestamp)

    - `applications` - Application tracking
      - `id` (uuid, primary key)
      - `profile_id` (uuid, references profiles)
      - `job_id` (uuid, references jobs)
      - `status` (text, 'pending', 'applied', 'rejected', 'interview', 'offer')
      - `applied_at` (timestamp)
      - `cover_letter` (text)
      - `notes` (text)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
    - Jobs table is readable by all authenticated users
    - Profile, matches, and applications are user-specific
*/

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  phone text DEFAULT '',
  location text DEFAULT '',
  resume_url text DEFAULT '',
  skills text[] DEFAULT '{}',
  experience_years integer DEFAULT 0,
  preferred_roles text[] DEFAULT '{}',
  preferred_locations text[] DEFAULT '{}',
  salary_min integer DEFAULT 0,
  salary_max integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  company text NOT NULL,
  location text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  requirements text DEFAULT '',
  salary_min integer DEFAULT 0,
  salary_max integer DEFAULT 0,
  job_type text DEFAULT 'full-time',
  source_url text NOT NULL,
  source_platform text NOT NULL DEFAULT 'indeed',
  posted_date timestamptz DEFAULT now(),
  scraped_at timestamptz DEFAULT now(),
  is_active boolean DEFAULT true
);

-- Job matches table
CREATE TABLE IF NOT EXISTS job_matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  job_id uuid REFERENCES jobs(id) ON DELETE CASCADE,
  fit_score integer NOT NULL DEFAULT 0 CHECK (fit_score >= 0 AND fit_score <= 100),
  match_reasons text[] DEFAULT '{}',
  missing_skills text[] DEFAULT '{}',
  ai_analysis text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  UNIQUE(profile_id, job_id)
);

-- Applications table
CREATE TABLE IF NOT EXISTS applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  job_id uuid REFERENCES jobs(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'applied', 'rejected', 'interview', 'offer')),
  applied_at timestamptz DEFAULT now(),
  cover_letter text DEFAULT '',
  notes text DEFAULT '',
  UNIQUE(profile_id, job_id)
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can read own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Jobs policies (readable by all authenticated users)
CREATE POLICY "Authenticated users can read jobs"
  ON jobs
  FOR SELECT
  TO authenticated
  USING (true);

-- Job matches policies
CREATE POLICY "Users can read own job matches"
  ON job_matches
  FOR SELECT
  TO authenticated
  USING (profile_id = auth.uid());

CREATE POLICY "Users can insert own job matches"
  ON job_matches
  FOR INSERT
  TO authenticated
  WITH CHECK (profile_id = auth.uid());

-- Applications policies
CREATE POLICY "Users can read own applications"
  ON applications
  FOR SELECT
  TO authenticated
  USING (profile_id = auth.uid());

CREATE POLICY "Users can insert own applications"
  ON applications
  FOR INSERT
  TO authenticated
  WITH CHECK (profile_id = auth.uid());

CREATE POLICY "Users can update own applications"
  ON applications
  FOR UPDATE
  TO authenticated
  USING (profile_id = auth.uid())
  WITH CHECK (profile_id = auth.uid());

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_jobs_active ON jobs(is_active, posted_date DESC);
CREATE INDEX IF NOT EXISTS idx_job_matches_score ON job_matches(profile_id, fit_score DESC);
CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(profile_id, status, applied_at DESC);