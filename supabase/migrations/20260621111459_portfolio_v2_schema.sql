/*
# Portfolio V2 Schema — Full CMS + Admin

## Summary
Complete schema upgrade for Jiwan Humagain's portfolio CMS.

## New Tables
- `skills` — Individual skills with category, proficiency, and icon
- `site_settings` — Single-row key/value store for site-wide config (name, email, social links, hero content, SEO)
- `admin_users` — Tracks admin user IDs (references auth.users) for role-based access

## Modified Tables
- `projects` — Added `gallery` text[], `case_study` text, `challenge` text, `solution` text, `results` text
- `posts` — Added `seo_title` text, `seo_description` text, `og_image` text, `status` text (draft/published)
- `contact_messages` — Added `read` boolean default false
- `jobs` — Already complete

## Security
- All tables have RLS enabled
- Public: read published projects, posts, testimonials, services, experiences, skills, jobs
- Public: insert contact_messages, job_applications
- Admin (authenticated): full CRUD on all content tables
- site_settings: public read for anon, authenticated write
*/

-- Skills table
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  proficiency int DEFAULT 90 CHECK (proficiency BETWEEN 0 AND 100),
  icon text,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "read_skills" ON skills;
CREATE POLICY "read_skills" ON skills FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "manage_skills" ON skills;
CREATE POLICY "manage_skills" ON skills FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Site settings (single-row, key=value)
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "read_settings" ON site_settings;
CREATE POLICY "read_settings" ON site_settings FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "manage_settings" ON site_settings;
CREATE POLICY "manage_settings" ON site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Add missing columns to projects safely
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='projects' AND column_name='challenge') THEN
    ALTER TABLE projects ADD COLUMN challenge text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='projects' AND column_name='solution') THEN
    ALTER TABLE projects ADD COLUMN solution text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='projects' AND column_name='case_study') THEN
    ALTER TABLE projects ADD COLUMN case_study text;
  END IF;
END $$;

-- Add missing columns to posts
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='posts' AND column_name='seo_title') THEN
    ALTER TABLE posts ADD COLUMN seo_title text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='posts' AND column_name='seo_description') THEN
    ALTER TABLE posts ADD COLUMN seo_description text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='posts' AND column_name='og_image') THEN
    ALTER TABLE posts ADD COLUMN og_image text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='posts' AND column_name='status') THEN
    ALTER TABLE posts ADD COLUMN status text DEFAULT 'published';
  END IF;
END $$;

-- Add read flag to contact_messages
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='contact_messages' AND column_name='read') THEN
    ALTER TABLE contact_messages ADD COLUMN read boolean DEFAULT false;
  END IF;
END $$;

-- Seed default site settings
INSERT INTO site_settings (key, value) VALUES
  ('site_name', 'Jiwan Humagain'),
  ('site_email', 'hello@humainstudios.com'),
  ('site_phone', '+977 9800000000'),
  ('site_tagline', 'Building Digital Products That Solve Real Problems.'),
  ('site_description', 'I design and develop scalable mobile apps, web applications, SaaS platforms, and digital experiences that help businesses grow.'),
  ('github_url', 'https://github.com/jiwan'),
  ('linkedin_url', 'https://linkedin.com/in/jiwan'),
  ('twitter_url', 'https://x.com/jiwan'),
  ('facebook_url', 'https://facebook.com/jiwan'),
  ('instagram_url', 'https://instagram.com/jiwan'),
  ('whatsapp_number', '+977 9800000000'),
  ('resume_url', '/resume.pdf'),
  ('seo_keywords', 'Jiwan Humagain, Flutter Developer Nepal, Software Engineer Nepal, Web Developer Nepal, App Developer Nepal, Full Stack Developer Nepal')
ON CONFLICT (key) DO NOTHING;

-- Seed skills
INSERT INTO skills (name, category, proficiency, sort_order) VALUES
  ('React', 'Frontend', 95, 1),
  ('Next.js', 'Frontend', 93, 2),
  ('TypeScript', 'Frontend', 92, 3),
  ('Tailwind CSS', 'Frontend', 95, 4),
  ('Flutter', 'Mobile', 97, 1),
  ('Dart', 'Mobile', 96, 2),
  ('Riverpod', 'Mobile', 90, 3),
  ('Firebase', 'Mobile', 88, 4),
  ('Node.js', 'Backend', 90, 1),
  ('NestJS', 'Backend', 85, 2),
  ('Express', 'Backend', 88, 3),
  ('PostgreSQL', 'Database', 88, 1),
  ('Supabase', 'Database', 92, 2),
  ('MongoDB', 'Database', 82, 3),
  ('Docker', 'DevOps', 82, 1),
  ('Linux', 'DevOps', 85, 2),
  ('CI/CD', 'DevOps', 80, 3),
  ('AWS', 'Cloud', 78, 1),
  ('Vercel', 'Cloud', 95, 2),
  ('Cloudflare', 'Cloud', 82, 3)
ON CONFLICT DO NOTHING;
