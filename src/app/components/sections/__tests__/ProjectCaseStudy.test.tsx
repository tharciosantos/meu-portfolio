import { describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProjectCaseStudy } from '../ProjectCaseStudy';
import Projects from '../Projects';
import { LanguageProvider } from '../../LanguageProvider';
import { LanguageSwitcher } from '../../LanguageSwitcher';
import ProjectPage, { generateStaticParams } from '@/app/projetos/[slug]/page';
import { getProjects } from '@/data/projects';

describe('ProjectCaseStudy', () => {
  it('renderiza o case study do ManutFlow com contagem atualizada e sem suítes', () => {
    render(<ProjectCaseStudy slug="manutflow" />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'ManutFlow: Controle de Manutenção' })
    ).toBeInTheDocument();
    expect(screen.getByText('O desafio')).toBeInTheDocument();
    expect(screen.getByText('Simulador Industrial')).toBeInTheDocument();
    expect(screen.getByText('Minha responsabilidade')).toBeInTheDocument();
    expect(screen.getByText('Decisão técnica')).toBeInTheDocument();
    expect(screen.getByText('Aprendizado')).toBeVisible();
    expect(screen.getByText('Segurança e validações')).toBeInTheDocument();
    expect(screen.getByText('Publicado · Em desenvolvimento contínuo')).toBeInTheDocument();
    expect(screen.getByText('Implementado')).toBeInTheDocument();
    expect(screen.getByText('Resultado')).toBeInTheDocument();
    expect(screen.getAllByText('306 testes automatizados').length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /Voltar para projetos/ })).toHaveAttribute(
      'href',
      '/#projetos'
    );
    expect(screen.getByRole('link', { name: /HelpFlow: Sistema de Help Desk/i })).toHaveAttribute(
      'href',
      '/projetos/helpflow'
    );
  });

  it('exibe a evidência de testes do HelpFlow com 331 unitários e 55 E2E', () => {
    render(<ProjectCaseStudy slug="helpflow" />);

    expect(
      screen.getByText('331 testes unitários no Vitest + 55 cenários E2E no Cypress')
    ).toBeInTheDocument();
  });

  it('não renderiza nada para um projeto secundário', () => {
    const { container } = render(<ProjectCaseStudy slug="devlinks" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('não renderiza nada para um slug inexistente', () => {
    const { container } = render(<ProjectCaseStudy slug="slug-inexistente" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('garante que cada href de estudo de caso nos cards da Home resolve como rota válida em PT e EN', async () => {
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

    const user = userEvent.setup();
    const validSlugs = new Set(generateStaticParams().map((p) => p.slug));

    for (const lang of ['pt', 'en'] as const) {
      const expectedFeatured = getProjects(lang).filter((p) => p.kind === 'featured');

      render(
        <LanguageProvider>
          <LanguageSwitcher />
          <Projects />
        </LanguageProvider>
      );

      if (lang === 'en') {
        await user.click(screen.getByRole('button', { name: 'Switch to English' }));
      }

      const ctaLabel = lang === 'en' ? 'Case study' : 'Estudo de caso';
      const caseLinks = screen.getAllByRole('link', { name: ctaLabel });
      expect(caseLinks).toHaveLength(expectedFeatured.length);

      const hrefs = caseLinks.map((link) => link.getAttribute('href'));
      cleanup();

      for (const href of hrefs) {
        expect(href).toMatch(/^\/projetos\/[a-z0-9-]+$/);
        const slug = href!.replace('/projetos/', '');
        expect(validSlugs.has(slug)).toBe(true);

        const matchedData = expectedFeatured.find((p) => p.slug === slug);
        expect(matchedData).toBeDefined();

        const pageElement = await ProjectPage({ params: Promise.resolve({ slug }) });
        render(<LanguageProvider>{pageElement}</LanguageProvider>);

        expect(
          screen.getByRole('heading', { level: 1, name: matchedData!.title })
        ).toBeInTheDocument();
        cleanup();
      }
    }

    render(
      <LanguageProvider>
        <LanguageSwitcher />
      </LanguageProvider>
    );
    await user.click(screen.getByRole('button', { name: 'Mudar para português' }));
    cleanup();
  });
});
