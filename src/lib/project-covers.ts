export type CoverAccent = 'circles' | 'stack' | 'lines';

interface ProjectCover {
  title: string;
  colors: [string, string];
  accent: CoverAccent;
}

// Cover treatments from the final Projects frame in Penpot.
export const projectCovers: Record<string, ProjectCover> = {
  breezex: { title: 'BreezeX', colors: ['#0b2c3d', '#176a87'], accent: 'circles' },
  attendify: { title: 'Attendify', colors: ['#174d75', '#1463e8'], accent: 'stack' },
  'rodja-donation': { title: 'Rodja Donation', colors: ['#134e5e', '#27738a'], accent: 'lines' },
  'rodja-tv': { title: 'Rodja TV', colors: ['#243b82', '#3956b8'], accent: 'circles' },
  'jod-indonesia': { title: 'JOD Indonesia', colors: ['#37306b', '#5747a6'], accent: 'stack' },
  gocas: { title: 'GoCas', colors: ['#07546b', '#176c91'], accent: 'lines' },
  aclean: { title: 'AClean', colors: ['#263a73', '#5146a3'], accent: 'circles' },
  'si-domani': { title: 'SI DOMANI', colors: ['#0b2c3d', '#275f80'], accent: 'stack' },
  fishku: { title: 'FISHKU', colors: ['#124c68', '#1766a0'], accent: 'lines' },
  spot: { title: 'SPOT', colors: ['#283774', '#1463e8'], accent: 'circles' }
};
