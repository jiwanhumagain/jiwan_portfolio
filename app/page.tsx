import { Hero } from '@/components/site/hero';
import { Clients } from '@/components/site/clients';
import { About } from '@/components/site/about';
import { Projects } from '@/components/site/projects';
import { Services } from '@/components/site/services';
import { Skills } from '@/components/site/skills';
import { Experience } from '@/components/site/experience';
import { Testimonials } from '@/components/site/testimonials';
import { Achievements } from '@/components/site/achievements';
import { TechStack } from '@/components/site/tech-stack';
import { Blog } from '@/components/site/blog';
import { Careers } from '@/components/site/careers';
import { Resume } from '@/components/site/resume';
import { CTA } from '@/components/site/cta';
import { Contact } from '@/components/site/contact';
import {
  getProjects,
  getExperiences,
  getServices,
  getSkills,
  getTestimonials,
  getPosts,
  getJobs,
} from '@/lib/queries';

export const revalidate = 60;

export default async function Home() {
  const [projects, experiences, services, skills, testimonials, posts, jobs] =
    await Promise.all([
      getProjects(),
      getExperiences(),
      getServices(),
      getSkills(),
      getTestimonials(),
      getPosts(3),
      getJobs(),
    ]);

  return (
    <>
      <Hero />
      {/* <Clients /> */}
      <About />
      <Achievements />
      <Projects data={projects} />
      <Services data={services} />
      <Skills data={skills} />
      <Experience data={experiences} />
      <Testimonials data={testimonials} />
      <TechStack />
      <Blog data={posts} />
      <Careers data={jobs} />
      <Resume />
      <CTA />
      <Contact />
    </>
  );
}
