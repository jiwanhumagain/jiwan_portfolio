-- Projects
CREATE TABLE projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL,
  problem_solved text,
  results text,
  features text[] DEFAULT '{}',
  gallery text[] DEFAULT '{}',
  technologies text[] DEFAULT '{}',
  category text NOT NULL,
  image_url text,
  live_url text,
  github_url text,
  featured boolean DEFAULT false,
  published boolean DEFAULT true,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Blog posts
CREATE TABLE posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  excerpt text NOT NULL,
  content text NOT NULL,
  tags text[] DEFAULT '{}',
  category text,
  cover_image text,
  reading_time int DEFAULT 5,
  published boolean DEFAULT true,
  published_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Testimonials
CREATE TABLE testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text,
  position text,
  photo_url text,
  review text NOT NULL,
  rating int DEFAULT 5,
  published boolean DEFAULT true,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Experience
CREATE TABLE experiences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role text NOT NULL,
  company text NOT NULL,
  period text NOT NULL,
  description text NOT NULL,
  current boolean DEFAULT false,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Services
CREATE TABLE services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon text,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Jobs
CREATE TABLE jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  department text,
  type text,
  location text,
  salary text,
  description text NOT NULL,
  requirements text[] DEFAULT '{}',
  benefits text[] DEFAULT '{}',
  deadline date,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Job applications
CREATE TABLE job_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid REFERENCES jobs(id) ON DELETE CASCADE,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  cover_letter text,
  resume_url text,
  created_at timestamptz DEFAULT now()
);

-- Contact messages
CREATE TABLE contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  budget text,
  project_type text,
  message text NOT NULL,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Public read policies for published content
CREATE POLICY "read_projects" ON projects FOR SELECT TO anon, authenticated USING (published = true);
CREATE POLICY "read_posts" ON posts FOR SELECT TO anon, authenticated USING (published = true);
CREATE POLICY "read_testimonials" ON testimonials FOR SELECT TO anon, authenticated USING (published = true);
CREATE POLICY "read_experiences" ON experiences FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "read_services" ON services FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "read_jobs" ON jobs FOR SELECT TO anon, authenticated USING (published = true);

-- Public insert for applications and contact messages
CREATE POLICY "insert_applications" ON job_applications FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "insert_messages" ON contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Authenticated full access for management
CREATE POLICY "manage_projects" ON projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "manage_posts" ON posts FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "manage_testimonials" ON testimonials FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "manage_experiences" ON experiences FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "manage_services" ON services FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "manage_jobs" ON jobs FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "manage_applications" ON job_applications FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "manage_messages" ON contact_messages FOR ALL TO authenticated USING (true) WITH CHECK (true);
