export type CoverAccent = 'circles' | 'stack' | 'lines';

interface ProjectCover {
  title: string;
  colors: [string, string];
  accent: CoverAccent;
}

// Cover treatments from the final Projects frame in Penpot.
export const projectCovers: Record<string, ProjectCover> = {
  'e-cpo': { title: 'E-CPO', colors: ['#17495c', '#246e89'], accent: 'circles' },
  lanpu: { title: 'LANPU', colors: ['#34320b', '#77700d'], accent: 'stack' },
  'lanpu-admin': { title: 'LANPU Admin', colors: ['#282828', '#6d640c'], accent: 'lines' },
  ufood: { title: 'UFOOD', colors: ['#702540', '#c24b75'], accent: 'circles' },
  poqir: { title: 'POQIR', colors: ['#194b94', '#3979d9'], accent: 'lines' },
  mkk: { title: 'MKK', colors: ['#06482f', '#08744b'], accent: 'lines' },
  'loyalty-sucor': { title: 'Loyalty Sucor', colors: ['#122b56', '#214b89'], accent: 'stack' },
  spot: { title: 'SPOT', colors: ['#873500', '#ec6500'], accent: 'circles' },
  fishku: { title: 'Fishku', colors: ['#17456b', '#5898ce'], accent: 'stack' },
  'si-domani': { title: 'SI DOMANI', colors: ['#00648a', '#009bd0'], accent: 'lines' },
  aclean: { title: 'AClean', colors: ['#004b42', '#00a58e'], accent: 'circles' },
  gocas: { title: 'GoCas', colors: ['#15594e', '#d5a31e'], accent: 'lines' },
  'jod-indonesia': { title: 'JOD Indonesia', colors: ['#874500', '#ef941c'], accent: 'stack' },
  'rodja-tv': { title: 'Rodja TV', colors: ['#680b16', '#d91c31'], accent: 'circles' },
  'rodja-donation': { title: 'Donasi Rodja', colors: ['#801019', '#c82a34'], accent: 'stack' },
  attendify: { title: 'Attendify', colors: ['#087d99', '#16b9d1'], accent: 'circles' },
  breezex: { title: 'BreezeX', colors: ['#222222', '#737373'], accent: 'lines' },
  eyd: { title: 'EYD', colors: ['#29246a', '#5148a0'], accent: 'lines' },
  'jadwal-salat-indonesia': { title: 'Jadwal Salat', colors: ['#00535a', '#008d91'], accent: 'lines' },
  'uud-ri-1945': { title: 'UUD RI 1945', colors: ['#350000', '#703434'], accent: 'lines' }
};
