import { experience, profile, projects, skills } from '#lib/data/index';
import type { Experience, PortfolioProfile, Project, SkillGroup } from '#lib/types/portfolio';
import contentId from './content.id.json';
import type { Locale } from './locale';

type ProjectTranslation = Pick<Project, 'role' | 'description' | 'features' | 'layoutDescription'> & {
  coverAlt: string;
  layoutAlts?: Record<string, string>;
};
type ExperienceTranslation = Pick<Experience, 'role' | 'employmentType' | 'highlights'>;
type ContentTranslation = {
  profile: Pick<PortfolioProfile, 'roles' | 'introduction' | 'about' | 'contactMessage'>;
  projects: Record<string, ProjectTranslation>;
  experience: Record<string, ExperienceTranslation>;
  skillLabels: Record<string, string>;
  labels: { categories: Record<string, string>; skillItems: Record<string, string> };
};

const translations: ContentTranslation = contentId;

function requireTranslation<T>(entries: Record<string, T>, id: string): T {
  const entry = entries[id];
  if (!entry) throw new Error(`Missing Indonesian translation for ${id}`);
  return entry;
}

export function getPortfolioContent(locale: Locale) {
  if (locale === 'en') return { profile, projects, experience, skills };

  const localizedProfile: PortfolioProfile = { ...profile, ...translations.profile };
  const localizedProjects: Project[] = projects.map((project) => {
    const translated = requireTranslation(translations.projects, project.id);
    const { coverAlt, layoutAlts, ...text } = translated;
    return {
      ...project,
      ...text,
      categories: project.categories.map((label) => translations.labels.categories[label] ?? label),
      cover: { ...project.cover, alt: coverAlt },
      layouts: project.layouts.map((image) => ({
        ...image,
        alt: requireTranslation(layoutAlts ?? {}, image.src)
      }))
    };
  });
  const localizedExperience: Experience[] = experience.map((entry) => ({
    ...entry,
    ...requireTranslation(translations.experience, entry.id)
  }));
  const localizedSkills: SkillGroup[] = skills.map((group) => ({
    ...group,
    label: requireTranslation(translations.skillLabels, group.id),
    items: group.items.map((item) => translations.labels.skillItems[item] ?? item)
  }));

  return {
    profile: localizedProfile,
    projects: localizedProjects,
    experience: localizedExperience,
    skills: localizedSkills
  };
}
