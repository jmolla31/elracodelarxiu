export const SITE = {
  title: "El Racó de l'Arxiu",
  tagline: 'Més enllà de calaixos, gravacions i partitures.',
  description:
    "El Racó de l'Arxiu conserva, divulga i apropa els documents i partitures de la Societat Unió Artística Musical d'Ontinyent: les anècdotes, curiositats i orígens de la nostra música.",
  keywords: ['arxiu', 'música', 'música festera', 'banda', 'Ontinyent', 'història', 'Unió Artística Musical'],
  organization: "Unió Artística Musical d'Ontinyent",
  organizationUrl: 'https://www.suamontinyent.com/',
  email: 'arxiu@suamontinyent.com',
  image: '/images/mainbanner.jpg',
  lang: 'ca',
  locale: 'ca_ES',
};

export const NAV = [
  { href: '/posts/', label: 'Articles' },
  { href: '/obres/', label: 'Obres' },
  { href: '/about/', label: 'Sobre el projecte' },
  { href: '/suggereix-canvis/', label: 'Suggereix canvis' },
];

export const SOCIAL = [
  { name: 'Instagram', href: 'https://www.instagram.com/uamontinyent' },
  { name: 'YouTube', href: 'https://www.youtube.com/@uamontinyent' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@uamontinyent' },
];

const dateFmt = new Intl.DateTimeFormat('ca', { day: 'numeric', month: 'long', year: 'numeric' });
const shortFmt = new Intl.DateTimeFormat('ca', { day: 'numeric', month: 'short', year: 'numeric' });

export const formatDate = (d: Date) => dateFmt.format(d);
export const formatDateShort = (d: Date) => shortFmt.format(d).replace(/\.$/, '');

/** Tag/category URL segment, matching the slugs the Hugo site used (lowercase, unicode kept). */
export const termSlug = (term: string) => term.trim().toLowerCase().replace(/\s+/g, '-');
