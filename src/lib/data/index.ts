import profileData from './profile.json';
import projectsData from './projects.json';
import experienceData from './experience.json';
import skillsData from './skills.json';
import type { Experience, PortfolioProfile, Project, SkillGroup } from '$lib/types/portfolio';

export const profile: PortfolioProfile = profileData;
export const projects: Project[] = projectsData;
export const experience: Experience[] = experienceData;
export const skills: SkillGroup[] = skillsData;
