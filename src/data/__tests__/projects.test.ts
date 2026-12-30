import { describe, it, expect } from 'vitest';
import { projects, projectsEn } from '../projects';
import { TEST_COUNTS } from '../testCounts';

describe('projects', () => {
  it('mantém exatamente dois projetos em destaque (HelpFlow primeiro, ManutFlow depois) e DevLinks como faixa menor', () => {
    const destaques = projects.filter((project) => project.kind === 'featured');
    const secundarios = projects.filter((project) => project.kind === 'secondary');

    expect(destaques.map((p) => p.slug)).toEqual(['helpflow', 'manutflow']);
    expect(destaques.every((p) => p.status === 'production')).toBe(true);
    expect(secundarios.map((p) => p.slug)).toEqual(['devlinks']);
  });

  it('usa a fonte única de contagens de testes nos cards e estudos de caso sem mencionar arquivos ou suítes', () => {
    const allProjects = [...projects, ...projectsEn];

    for (const project of allProjects) {
      const texts = [
        project.cardMeta,
        project.outcome ?? '',
        project.technicalHighlight ?? '',
        ...(project.evidence ?? []),
        ...(project.metrics ?? []),
        ...(project.architectureLinks?.map((link) => link.label) ?? []),
      ].join(' ');

      expect(texts).not.toMatch(/suítes|suites|arquivos|files/i);
    }

    const manutflow = projects.find((p) => p.slug === 'manutflow')!;
    expect(manutflow.cardMeta).toContain(`${TEST_COUNTS.manutflow.total} testes`);
    expect(manutflow.outcome).toContain(`${TEST_COUNTS.manutflow.total} testes`);

    const helpflow = projects.find((p) => p.slug === 'helpflow')!;
    expect(helpflow.cardMeta).toContain(
      `${TEST_COUNTS.helpflow.unit} testes + ${TEST_COUNTS.helpflow.e2e} E2E`
    );
    expect(helpflow.outcome).toContain(`${TEST_COUNTS.helpflow.unit} testes unitários`);
    expect(helpflow.outcome).toContain(`${TEST_COUNTS.helpflow.e2e} cenários E2E`);

    const devlinks = projects.find((p) => p.slug === 'devlinks')!;
    expect(devlinks.cardMeta).toContain(`${TEST_COUNTS.devlinks.api} testes de API + E2E`);
    expect(devlinks.imageUrl).toBe('/images/devlinks/tela-dashboard.webp');
  });

  it('mantém evidências técnicas e links de arquitetura nos cases principais', () => {
    const destaques = projects.filter((project) => project.kind === 'featured');

    destaques.forEach((project) => {
      expect(project.responsibility).toBeTruthy();
      expect(project.challenge).toBeTruthy();
      expect(project.decision).toBeTruthy();
      expect(project.evidence?.length).toBeGreaterThan(0);
      expect(project.architectureLinks?.length).toBeGreaterThan(0);
      expect(project.demoUrl).toBeTruthy();
      expect(project.imageUrl).toBeTruthy();
    });
  });
});
