import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import About from '../About';
import { LanguageProvider } from '../../LanguageProvider';
import { LanguageSwitcher } from '../../LanguageSwitcher';

describe('About (Linha do tempo interativa)', () => {
  it('navega pelas etapas da trajetória por teclado e clique e traduz para inglês', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <LanguageSwitcher />
        <About />
      </LanguageProvider>
    );

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(3);
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('HelpFlow');
    tabs[2].focus();
    await user.keyboard('{ArrowUp}');
    expect(tabs[1]).toHaveFocus();
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/modelagem e as regras do ManutFlow/i)).toBeInTheDocument();

    await user.keyboard('{End}');
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Diagnóstico de hardware, software e redes.')).toBeInTheDocument();

    await user.keyboard('{Home}');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

    await user.click(screen.getByRole('button', { name: 'Switch to English' }));
    expect(screen.getByText("My journey didn't start in code.")).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Professional experience' })
    ).toBeInTheDocument();
    const eduHeading = screen.getByRole('heading', { level: 3, name: 'Education' });
    const eduCard = eduHeading.closest('.about-edu-card') as HTMLElement;
    expect(within(eduCard).getByText('Jul 2027')).toBeInTheDocument();
    expect(within(eduCard).getByText('2023')).toBeInTheDocument();

    expect(screen.getByRole('tabpanel')).toHaveTextContent('Hydraulic cylinder maintenance');
    await user.click(screen.getByRole('button', { name: 'Mudar para português' }));
    expect(within(eduCard).getByText('jul/2027')).toBeInTheDocument();
  });
});
