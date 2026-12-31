import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LanguageProvider } from '../LanguageProvider';
import Navbar from '../Navbar';
import Hero from '../sections/Hero';
import Projects from '../sections/Projects';
import About from '../sections/About';
import Contact from '../sections/Contact';
import { navLinks } from '@/data/constants';

function mockLocalStorage() {
  const store = new Map<string, string>();
  Object.defineProperty(window, 'localStorage', {
    value: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => void store.set(key, value),
      removeItem: (key: string) => void store.delete(key),
      clear: () => store.clear(),
    },
    configurable: true,
  });
}

describe('conteúdo do portfólio compacto', () => {
  beforeEach(() => {
    mockLocalStorage();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('mantém a navegação superior com Projetos, Processo, Sobre e Contato', () => {
    expect(navLinks.map(({ label, href }) => ({ label, href }))).toEqual([
      { label: 'Projetos', href: '#projetos' },
      { label: 'Processo', href: '#processo' },
      { label: 'Sobre', href: '#sobre' },
      { label: 'Contato', href: '#contato' },
    ]);
  });

  it('renderiza o Hero com nome sr-only, botões de exploração, currículo e links', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <Hero />
      </LanguageProvider>
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Tharcio Santos' })).toBeInTheDocument();
    const roleEl = document.querySelector('.role');
    expect(roleEl).toHaveTextContent('Desenvolvedor Full Stack Júnior · Caeté, MG');
    expect(screen.getByText('Caeté, MG')).toHaveClass('nowrap');
    expect(
      screen.getByText(
        'Desenvolvo aplicações web com autenticação, controle de acesso, bancos relacionais e testes automatizados.'
      )
    ).toBeInTheDocument();

    const cvLink = screen.getByRole('link', { name: 'Baixar currículo' });
    expect(cvLink).toHaveAttribute('href', '/curriculo-tharcio-santos.pdf');
    expect(cvLink).toHaveAttribute('download');
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/tharciosantos'
    );
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/tharcio-santos-dev'
    );

    const helpBtn = screen.getByRole('button', { name: 'Explorar HelpFlow' });
    const manutBtn = screen.getByRole('button', { name: 'Explorar ManutFlow' });

    await user.click(helpBtn);
    expect(helpBtn).toHaveAttribute('aria-pressed', 'true');
    expect(manutBtn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByText('HelpFlow: help desk com Prisma, NextAuth e Zod.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver demonstração' })).toHaveAttribute(
      'href',
      'https://helpflow.vercel.app'
    );
    expect(screen.getByRole('link', { name: 'Estudo de caso' })).toHaveAttribute(
      'href',
      '/projetos/helpflow'
    );
    expect(screen.getByRole('link', { name: 'Ver código' })).toHaveAttribute(
      'href',
      'https://github.com/tharciosantos/helpflow'
    );

    await user.click(manutBtn);
    expect(manutBtn).toHaveAttribute('aria-pressed', 'true');
    expect(helpBtn).toHaveAttribute('aria-pressed', 'false');
    expect(
      screen.getByText('ManutFlow: gestão de manutenção com Next.js e Supabase RLS.')
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver demonstração' })).toHaveAttribute(
      'href',
      'https://manutflow.vercel.app'
    );
    expect(screen.getByRole('link', { name: 'Estudo de caso' })).toHaveAttribute(
      'href',
      '/projetos/manutflow'
    );
    expect(screen.getByRole('link', { name: 'Ver código' })).toHaveAttribute(
      'href',
      'https://github.com/tharciosantos/manutflow'
    );

    // Segundo clique no mesmo botão remove o foco
    await user.click(manutBtn);
    expect(manutBtn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByRole('link', { name: 'Ver demonstração' })).not.toBeInTheDocument();
  });

  it('renderiza Projetos com HelpFlow primeiro, ManutFlow depois, DevLinks e projetos complementares sem portfólio pessoal', () => {
    render(
      <LanguageProvider>
        <Projects />
      </LanguageProvider>
    );

    expect(screen.getByRole('heading', { level: 2, name: 'Projetos' })).toBeInTheDocument();
    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual(['HelpFlow', 'ManutFlow', 'DevLinks']);
    expect(screen.getAllByText('Publicado · Em desenvolvimento contínuo')).toHaveLength(2);
    expect(
      screen.getByText('Next.js · Prisma · NextAuth · 331 testes + 55 E2E')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Next.js · TypeScript · Supabase RLS · 306 testes')
    ).toBeInTheDocument();
    expect(
      screen.getByText('React · Express · MongoDB · 15 testes de API + E2E')
    ).toBeInTheDocument();

    const helpNav = screen.getByRole('navigation', { name: 'Links do HelpFlow' });
    expect(within(helpNav).getByRole('link', { name: 'Estudo de caso' })).toHaveAttribute(
      'href',
      '/projetos/helpflow'
    );

    const manutNav = screen.getByRole('navigation', { name: 'Links do ManutFlow' });
    expect(within(manutNav).getByRole('link', { name: 'Estudo de caso' })).toHaveAttribute(
      'href',
      '/projetos/manutflow'
    );

    const devlinksNav = screen.getByRole('navigation', { name: 'Links do DevLinks' });
    expect(
      within(devlinksNav).queryByRole('link', { name: 'Estudo de caso' })
    ).not.toBeInTheDocument();

    expect(
      screen.getByText(/Outros projetos complementares: Lista de Mercado e Crypto Dashboard\./)
    ).toBeInTheDocument();
    expect(screen.queryByText(/Portfólio pessoal/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver no GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/tharciosantos'
    );
  });

  it('renderiza Sobre com foto, frase, linha do tempo interativa e formação separada', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <About />
      </LanguageProvider>
    );

    expect(screen.getByRole('heading', { level: 2, name: 'Sobre' })).toBeInTheDocument();
    expect(screen.getByText('Minha trajetória não começou no código.')).toBeInTheDocument();
    expect(screen.getByAltText('Foto de Tharcio Santos')).toBeInTheDocument();
    expect(
      screen.getByText(/Vim da manutenção industrial e do suporte de TI\./)
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 3, name: 'Experiência profissional' })
    ).toBeInTheDocument();
    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(3);
    expect(tabs[0]).toHaveTextContent('2022 · jan–maiAuxiliar MecânicoKomaq');
    expect(tabs[1]).toHaveTextContent('2023 · mai–outAuxiliar Administrativo / CCOEPOS');
    expect(tabs[2]).toHaveTextContent('2024 · hojeSuporte e Manutenção de TIAutônomo');

    expect(screen.getByRole('tabpanel')).toHaveTextContent('HelpFlow');

    await user.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Ordens de serviço e controle de máquina parada.')).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 3, name: 'Formação acadêmica' })
    ).toBeInTheDocument();
    expect(screen.getByText('Análise e Desenvolvimento de Sistemas (ADS)')).toBeInTheDocument();
    expect(screen.getByText('Técnico em Mecânica')).toBeInTheDocument();
    expect(
      screen.getByText(/português nativo, inglês básico \(leitura técnica\)/)
    ).toBeInTheDocument();
  });

  it('mantém espaço reservado em Sobre quando a foto não está disponível', () => {
    render(
      <LanguageProvider>
        <About photoUrl={null} />
      </LanguageProvider>
    );

    expect(screen.getByText(/Sua foto/)).toBeInTheDocument();
    expect(screen.getByText(/800 × 1000 px/)).toBeInTheDocument();
  });

  it('alterna todo o conteúdo para inglês ao clicar no botão EN', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <Navbar />
        <Hero />
        <Projects />
        <About />
        <Contact />
      </LanguageProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Switch to English' }));

    expect(document.querySelector('.role')).toHaveTextContent(
      'Junior Full Stack Developer · Caeté, Brazil'
    );
    expect(screen.getByText('Caeté, Brazil')).toHaveClass('nowrap');
    expect(screen.getByRole('button', { name: 'Explore HelpFlow' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Explore ManutFlow' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Download resume' })).toHaveLength(2);
    expect(screen.getAllByRole('link', { name: 'Case study' })).toHaveLength(2);
    expect(screen.queryByRole('link', { name: /Case study \(PT\/EN\)/ })).not.toBeInTheDocument();
    expect(screen.getByText('Have an interesting problem to solve?')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: "Let's talk." })).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toHaveTextContent(
      'Junior Full Stack Developer · Caeté, Brazil'
    );

    // Restaura português para não interferir em testes subsequentes
    await user.click(screen.getByRole('button', { name: 'Mudar para português' }));
  });
});
