import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Process from '../Process';
import { LanguageProvider } from '../../LanguageProvider';
import { LanguageSwitcher } from '../../LanguageSwitcher';

describe('Process (Como eu desenvolvo)', () => {
  it('renderiza as 4 etapas conectadas e atualiza o painel ao clicar ou navegar por teclado', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <LanguageSwitcher />
        <Process />
      </LanguageProvider>
    );

    expect(
      screen.getByRole('heading', { level: 2, name: 'Como eu desenvolvo' })
    ).toBeInTheDocument();
    expect(screen.getByText('Código é apenas uma parte do processo.')).toBeInTheDocument();

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(4);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Levantamento de requisitos')).toBeInTheDocument();

    // Navegação por teclado (ArrowRight -> etapa 02)
    tabs[0].focus();
    await user.keyboard('{ArrowRight}');
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Modelagem de dados')).toBeInTheDocument();

    // Tecla End -> etapa 04
    await user.keyboard('{End}');
    expect(tabs[3]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Pull Requests')).toBeInTheDocument();

    // Tecla Home -> etapa 01
    await user.keyboard('{Home}');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

    // Clique na etapa 03
    await user.click(tabs[2]);
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Testes automatizados')).toBeInTheDocument();

    // Tradução EN
    await user.click(screen.getByRole('button', { name: 'Switch to English' }));
    expect(screen.getByRole('heading', { level: 2, name: 'How I build' })).toBeInTheDocument();
    expect(screen.getByText('Code is only one part of the process.')).toBeInTheDocument();
    expect(screen.getByText('Automated testing')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Mudar para português' }));
  });
});
