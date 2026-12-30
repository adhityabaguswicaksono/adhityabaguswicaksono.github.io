import profileData from './en/profile.json';
import projectsData from './en/projects.json';
import experienceData from './en/experience.json';
import skillsData from './en/skills.json';
import profileId from './id/profile.json';
import projectsId from './id/projects.json';
import experienceId from './id/experience.json';
import skillsId from './id/skills.json';
import type { Experience, PortfolioProfile, Project, SkillGroup } from '#lib/types/portfolio';

export const profile: PortfolioProfile = profileData;
export const projects: Project[] = projectsData;
export const experience: Experience[] = experienceData;
export const skills: SkillGroup[] = skillsData;

export const portfolioContent = {
  en: { profile, projects, experience, skills },
  id: {
    profile: profileId,
    projects: projectsId,
    experience: experienceId,
    skills: skillsId
  }
} satisfies Record<'en' | 'id', {
  profile: PortfolioProfile;
  projects: Project[];
  experience: Experience[];
  skills: SkillGroup[];
}>;
