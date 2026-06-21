export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  problem_solved: string | null;
  challenge: string | null;
  solution: string | null;
  results: string | null;
  case_study: string | null;
  features: string[];
  gallery: string[];
  technologies: string[];
  category: string;
  image_url: string | null;
  live_url: string | null;
  github_url: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  category: string | null;
  cover_image: string | null;
  reading_time: number;
  published: boolean;
  status: string | null;
  seo_title: string | null;
  seo_description: string | null;
  og_image: string | null;
  published_at: string;
  created_at: string;
  updated_at: string;
};

export type Testimonial = {
  id: string;
  name: string;
  company: string | null;
  position: string | null;
  photo_url: string | null;
  review: string;
  rating: number;
  published: boolean;
  sort_order: number;
  created_at: string;
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  current: boolean;
  sort_order: number;
  created_at: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string | null;
  sort_order: number;
  created_at: string;
};

export type Skill = {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  icon: string | null;
  sort_order: number;
  created_at: string;
};

export type Job = {
  id: string;
  title: string;
  department: string | null;
  type: string | null;
  location: string | null;
  salary: string | null;
  description: string;
  requirements: string[];
  benefits: string[];
  deadline: string | null;
  published: boolean;
  created_at: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  budget: string | null;
  project_type: string | null;
  message: string;
  status: string;
  read: boolean;
  created_at: string;
};

export type JobApplication = {
  id: string;
  job_id: string;
  name: string;
  email: string;
  phone: string | null;
  cover_letter: string | null;
  resume_url: string | null;
  created_at: string;
};

export type SiteSetting = {
  id: string;
  key: string;
  value: string | null;
  updated_at: string;
};
