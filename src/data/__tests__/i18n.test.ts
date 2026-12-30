import { describe, expect, it } from 'vitest';
import { getDictionary } from '../i18n';
import { getProjects, projects, projectsEn } from '../projects';
import { getExperiencias } from '../experience';
import { GLOBE_TOOLS, GLOBE_TOOL_DESCRIPTIONS } from '../globe';

describe('i18n (pt/en)', () => {
  it('retorna o dicionário correto por idioma', () => {
    expect(getDictionary('pt').hero.role).toBe('Desenvolvedor Full Stack Júnior · Caeté, MG');
    expect(getDictionary('en').hero.role).toBe('Junior Full Stack Developer · Caeté, Brazil');
    expect(getDictionary('en').projects.caseStudyLink).toBe('Case study');
  });

  it('mantém a mesma estrutura de chaves entre pt e en', () => {
    expect(Object.keys(getDictionary('en'))).toEqual(Object.keys(getDictionary('pt')));
  });

  it('mantém paridade de chaves em todos os níveis aninhados', () => {
    const collectKeys = (value: unknown, prefix = ''): string[] => {
      if (Array.isArray(value)) {
        return value.flatMap((item, index) => collectKeys(item, `${prefix}[${index}]`));
      }
      if (value && typeof value === 'object') {
        return Object.entries(value).flatMap(([key, child]) => {
          const path = prefix ? `${prefix}.${key}` : key;
          return [path, ...collectKeys(child, path)];
        });
      }
      return [];
    };

    expect(collectKeys(getDictionary('en')).sort()).toEqual(
      collectKeys(getDictionary('pt')).sort()
    );
  });

  it('mantém descrições do globo para todas as ferramentas em PT e EN', () => {
    expect(Object.keys(GLOBE_TOOL_DESCRIPTIONS.pt)).toEqual([...GLOBE_TOOLS]);
    expect(Object.keys(GLOBE_TOOL_DESCRIPTIONS.en)).toEqual([...GLOBE_TOOLS]);
  });

  it('seleciona projetos em inglês quando solicitado', () => {
    expect(getProjects('pt')).toEqual(projects);
    expect(getProjects('en')).toEqual(projectsEn);
    expect(getProjects('en')[0].shortTitle).toBe('ManutFlow');
    expect(getProjects('en')[0].cardDescription).not.toBe(getProjects('pt')[0].cardDescription);
  });

  it('seleciona experiências em inglês na mesma ordem cronológica', () => {
    const pt = getExperiencias('pt');
    const en = getExperiencias('en');
    expect(pt.map((item) => item.org)).toEqual(['Komaq', 'EPOS', 'Autônomo']);
    expect(en.map((item) => item.org)).toEqual(['Komaq', 'EPOS', 'Self-employed']);
  });

  it('mantém slugs únicos e estáveis entre os idiomas', () => {
    const ptSlugs = projects.map((p) => p.slug).sort();
    const enSlugs = projectsEn.map((p) => p.slug).sort();

    expect(ptSlugs).toHaveLength(new Set(ptSlugs).size);
    expect(enSlugs).toEqual(ptSlugs);
  });

  it('traduz os textos da página de erro', () => {
    const pt = getDictionary('pt').error;
    const en = getDictionary('en').error;

    expect(pt.retry).toBe('Tentar novamente');
    expect(en.retry).toBe('Try again');
    expect(pt.title).not.toBe(en.title);
    expect(pt.description).not.toBe(en.description);
    expect(Object.keys(en)).toEqual(Object.keys(pt));
  });
});
