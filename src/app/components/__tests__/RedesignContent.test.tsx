import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Footer from '../Footer';
import Navbar from '../Navbar';
import About from '../sections/About';
import Capabilities from '../sections/Capabilities';
import Hero from '../sections/Hero';
import Process from '../sections/Process';
import Projects from '../sections/Projects';
import { navLinks } from '@/data/constants';

describe('conteúdo principal do redesign', () => {
  it('mantém a navbar na ordem editorial definida', () => {
    expect(navLinks.map(({ label, href }) => ({ label, href }))).toEqual([
      { label: 'Projetos', href: '#projetos' },
      { label: 'Processo', href: '#processo' },
      { label: 'Habilidades', href: '#habilidades' },
      { label: 'Sobre', href: '#sobre-mim' },
      { label: 'Contato', href: '#contato' },
    ]);
  });

  it('inclui a marca visível no nome acessível do link inicial', () => {
    render(<Navbar />);

    expect(
      screen.getByRole('link', {
        name: 'Tharcio.dev, voltar para o início',
      })
    ).toHaveAttribute('href', '/');
  });

  it('apresenta um processo geral sem depender de um projeto específico', () => {
    render(<Process />);

    expect(screen.getByRole('heading', { level: 2, name: 'Como eu trabalho' })).toBeInTheDocument();
    expect(screen.getByText(/Organizo o desenvolvimento em etapas pequenas/i)).toBeInTheDocument();
    expect(screen.getByText('04')).toBeInTheDocument();
    expect(screen.getByText('Qualidade & Entrega')).toBeInTheDocument();
    expect(screen.queryByText(/HelpFlow/i)).not.toBeInTheDocument();
  });

  it('renderiza competências após a conversão para servidor', () => {
    render(<Capabilities />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Stack e tecnologias' })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Tecnologias de Frontend & UI')).toBeInTheDocument();
    expect(screen.getByLabelText('Tecnologias de Testes & Versionamento')).toBeInTheDocument();
  });

  it('renderiza a nova copy e os acessos principais do Hero', () => {
    render(<Hero />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Desenvolvo sistemas completos, da interface aos dados.',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /TypeScript, React, Next\.js, Node\.js e PostgreSQL — aplicações web com controle de acesso/i
      )
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explorar projetos/i })).toHaveAttribute(
      'href',
      '#projetos'
    );
    expect(screen.getByRole('link', { name: /Baixar currículo/i })).toHaveAttribute(
      'href',
      '/curriculo-tharcio-santos.pdf'
    );
  });

  it('destaca os cases principais com link para a página de cada projeto', () => {
    render(<Projects />);

    expect(screen.getByRole('link', { name: 'ManutFlow: Controle de Manutenção' })).toHaveAttribute(
      'href',
      '/projetos/manutflow'
    );
    expect(screen.getByRole('link', { name: 'HelpFlow: Sistema de Help Desk' })).toHaveAttribute(
      'href',
      '/projetos/helpflow'
    );
  });

  it('exibe os projetos secundários em cards compactos com demo e código', () => {
    render(<Projects />);

    expect(screen.getByRole('heading', { level: 3, name: 'Outros projetos' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: 'DevLinks' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: 'Lista de Mercado' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: 'Crypto Dashboard' })).toBeInTheDocument();

    expect(screen.getAllByRole('link', { name: /Ver case study/ })).toHaveLength(2);
    expect(screen.queryByRole('link', { name: 'DevLinks' })).not.toBeInTheDocument();

    const devlinksCard = screen.getByRole('heading', { level: 4, name: 'DevLinks' }).closest('li');
    expect(devlinksCard).not.toBeNull();

    expect(
      within(devlinksCard!).getByRole('link', { name: 'Ver código de DevLinks no GitHub' })
    ).toHaveAttribute('href', 'https://github.com/tharciosantos/devlinks-web');
    expect(within(devlinksCard!).getByRole('link', { name: /Acessar aplicação/ })).toHaveAttribute(
      'href',
      'https://devlinks-web-api.vercel.app/'
    );
    expect(
      within(devlinksCard!).queryByRole('link', { name: /Ver case study/ })
    ).not.toBeInTheDocument();
  });

  it('unifica perfil atual, formação e trajetória anterior com clareza', () => {
    render(<About />);

    expect(screen.getByRole('heading', { level: 2, name: 'Sobre mim' })).toBeInTheDocument();
    expect(screen.getByText('Análise e Desenvolvimento de Sistemas')).toBeInTheDocument();
    expect(screen.getByText(/Anhanguera · Julho de 2027/)).toBeInTheDocument();
    expect(screen.getByText('Caeté, Minas Gerais')).toBeInTheDocument();
    expect(
      screen.getByText(
        /Aberto a posições Júnior e Estágio · Presencial\/híbrido em BH e região metropolitana/
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 4,
        name: 'Técnico de Suporte e Manutenção de TI · Autônomo',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 4, name: 'Auxiliar Mecânico · Komaq' })
    ).toBeInTheDocument();
    expect(screen.queryByText(/Busco uma oportunidade/i)).not.toBeInTheDocument();
  });

  it('declara o nível de inglês alinhado ao currículo', () => {
    render(<About />);

    expect(screen.getByText('Idiomas')).toBeInTheDocument();
    expect(screen.getByText('Português')).toBeInTheDocument();
    expect(screen.getByText('Nativo')).toBeInTheDocument();
    expect(screen.getByText('Inglês')).toBeInTheDocument();
    expect(screen.getByText('Básico, com leitura de documentação técnica')).toBeInTheDocument();
  });

  it('renderiza o Footer editorial e preserva os links profissionais', () => {
    render(<Footer />);

    const footer = within(screen.getByRole('contentinfo'));
    expect(footer.getByText('Tharcio Santos')).toBeInTheDocument();
    expect(footer.getByText('Desenvolvedor de Software Full Stack')).toBeInTheDocument();
    expect(
      footer.getByText('Projetos reais, aprendizado contínuo e construção de sistemas web.')
    ).toBeInTheDocument();
    expect(footer.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/tharciosantos'
    );
    expect(footer.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/tharcio-santos-dev/'
    );
    expect(footer.getByRole('link', { name: 'Contato' })).toHaveAttribute('href', '#contato');
    expect(
      footer.getByText(/Caeté, MG · presencial ou híbrido em BH e região metropolitana, ou remoto/)
    ).toBeInTheDocument();
    expect(footer.getByText('Next.js · TypeScript')).toBeInTheDocument();
  });

  it('não repete a navegação principal no Footer', () => {
    render(<Footer />);

    const footer = within(screen.getByRole('contentinfo'));
    for (const label of ['Projetos', 'Processo', 'Habilidades', 'Sobre']) {
      expect(footer.queryByRole('link', { name: label })).not.toBeInTheDocument();
    }
  });
});
