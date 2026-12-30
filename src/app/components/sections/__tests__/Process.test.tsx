import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Process from '../Process';
import { LanguageProvider } from '../../LanguageProvider';
import { LanguageSwitcher } from '../../LanguageSwitcher';

describe('Process (Como eu desenvolvo)', () => {
  it('associa cada aba ao painel e mantém o foco ao circular pelas extremidades', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <Process />
      </LanguageProvider>
    );
    const tabs = screen.getAllByRole('tab');
    for (const tab of tabs) {
      const panel = document.getElementById(tab.getAttribute('aria-controls')!);
      expect(panel).toHaveAttribute('aria-labelledby', tab.id);
      expect(panel?.hidden).toBe(tab.tabIndex !== 0);
    }
    tabs[0].focus();
    await user.keyboard('{ArrowLeft}');
    expect(tabs[3]).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(tabs[0]).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('tabpanel')).toHaveFocus();
  });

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
    expect(screen.getByRole('tabpanel')).toHaveTextContent('No HelpFlow');

    // Navegação por teclado (ArrowRight -> etapa 02)
    tabs[0].focus();
    await user.keyboard('{ArrowRight}');
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('No ManutFlow');

    // Tecla End -> etapa 04
    await user.keyboard('{End}');
    expect(tabs[3]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('demonstração com equipamentos');

    // Tecla Home -> etapa 01
    await user.keyboard('{Home}');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

    // Clique na etapa 03
    await user.click(tabs[2]);
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Valido os dados com Zod');

    // Tradução EN
    await user.click(screen.getByRole('button', { name: 'Switch to English' }));
    expect(screen.getByRole('heading', { level: 2, name: 'How I build' })).toBeInTheDocument();
    expect(screen.getByText('Code is only one part of the process.')).toBeInTheDocument();
    expect(screen.getByRole('tabpanel')).toHaveTextContent('I validate input with Zod');

    await user.click(screen.getByRole('button', { name: 'Mudar para português' }));
  });
});
