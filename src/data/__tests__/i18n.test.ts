import { describe, expect, it } from 'vitest';
import { getDictionary } from '../i18n';
import { getProjects, projects, projectsEn } from '../projects';
import { getCapabilities, capabilitiesEn } from '../capabilities';
import { getCompetenciasAplicadas, getExperiencias } from '../experience';

describe('i18n (pt/en)', () => {
  it('retorna o dicionário correto por idioma', () => {
    const ptHero = getDictionary('pt').hero;
    expect(`${ptHero.headlineStart}${ptHero.headlineEm}${ptHero.headlineEnd}`).toBe(
      'Desenvolvo sistemas completos, da interface aos dados.'
    );
    const enHero = getDictionary('en').hero;
    expect(`${enHero.headlineStart}${enHero.headlineEm}${enHero.headlineEnd}`).toBe(
      'I build complete systems, from interface to data.'
    );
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

  it('declara os idiomas nos dois dicionários', () => {
    const pt = getDictionary('pt').about;
    const en = getDictionary('en').about;

    expect(pt.languagesLabel).toBe('Idiomas');
    expect(pt.languageEnglishLevel).toContain('documentação');

    expect(en.languagesLabel).toBe('Languages');
    expect(en.languageEnglishLevel).toContain('Technical');

    expect(pt.languageEnglishLevel).not.toBe(en.languageEnglishLevel);
  });

  it('seleciona projetos em inglês quando solicitado', () => {
    expect(getProjects('pt')).toEqual(projects);
    expect(getProjects('en')).toEqual(projectsEn);
    expect(getProjects('en')[0].shortTitle).toBe('ManutFlow');
    expect(getProjects('en').find((p) => p.shortTitle === 'Grocery List')).toBeTruthy();
    expect(getProjects('en')[0].description).not.toBe(getProjects('pt')[0].description);
  });

  it('seleciona capacidades em inglês quando solicitado', () => {
    expect(getCapabilities('en')).toEqual(capabilitiesEn);
    expect(getCapabilities('en')[1].title).toBe('Backend & Security');
    expect(getCapabilities('en').every((c) => c.id)).toBe(true);
  });

  it('seleciona experiências e competências em inglês quando solicitado', () => {
    expect(getExperiencias('en')[0].role).toBe('IT Support and Maintenance Technician');
    expect(getCompetenciasAplicadas('en')[0].title).toBe('Problem investigation and solving');
    expect(getCompetenciasAplicadas('pt')).toHaveLength(4);
    expect(getCompetenciasAplicadas('pt').every((item) => item.title && item.description)).toBe(
      true
    );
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
