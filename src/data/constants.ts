export type NavLink = {
  href: string;
  label: string;
};

export const EMAIL = 'tharciosantos09@gmail.com';

/** URLs públicas centralizadas para evitar divergências entre as superfícies do portfólio */
export const SITE_URL = 'https://tharcio-portfolio.vercel.app';
export const GITHUB_URL = 'https://github.com/tharciosantos';
export const PORTFOLIO_REPO_URL = 'https://github.com/tharciosantos/meu-portfolio';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/tharcio-santos-dev';
export const RESUME_URL = '/curriculo-tharcio-santos.pdf';

export const sectionIdFromHref = (href: string) => {
  const index = href.indexOf('#');
  return index === -1 ? '' : href.slice(index + 1);
};

export const navLinks: NavLink[] = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#processo', label: 'Processo' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
];

export const SECTION_IDS = ['projetos', 'processo', 'sobre', 'contato'] as const;
