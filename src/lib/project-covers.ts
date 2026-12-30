export type CoverAccent = 'circles' | 'stack' | 'lines';

interface ProjectCover {
  title: string;
  colors: [string, string];
  accent: CoverAccent;
}

// Cover treatments from the final Projects frame in Penpot.
export const projectCovers: Record<string, ProjectCover> = {
  'e-cpo': { title: 'E-CPO', colors: ['#17495c', '#246e89'], accent: 'circles' }
};
