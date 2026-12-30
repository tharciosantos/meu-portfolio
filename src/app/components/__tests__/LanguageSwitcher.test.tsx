import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageProvider } from '../LanguageProvider';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { useLanguage } from '@/app/hooks/useLanguage';

function DemoCopy() {
  const { t } = useLanguage();
  return <p data-testid="role">{t.hero.role}</p>;
}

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

describe('LanguageSwitcher', () => {
  beforeEach(() => {
    mockLocalStorage();
  });

  it('alterna entre português e inglês com botão único, atualiza lang e persiste', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <DemoCopy />
        <LanguageSwitcher />
      </LanguageProvider>
    );

    expect(screen.getByTestId('role')).toHaveTextContent(
      'Desenvolvedor Full Stack Júnior · Caeté, MG'
    );
    const toEnButton = screen.getByRole('button', { name: 'Switch to English' });
    expect(toEnButton).toHaveTextContent('EN');
    expect(toEnButton).toHaveAttribute('lang', 'en');

    await user.click(toEnButton);
    expect(screen.getByTestId('role')).toHaveTextContent(
      'Junior Full Stack Developer · Caeté, Brazil'
    );
    const toPtButton = screen.getByRole('button', { name: 'Mudar para português' });
    expect(toPtButton).toHaveTextContent('PT');
    expect(toPtButton).toHaveAttribute('lang', 'pt-BR');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe('Tharcio Santos · Junior full stack developer');
    expect(window.localStorage.getItem('tharcio-language')).toBe('en');

    await user.click(toPtButton);
    expect(screen.getByTestId('role')).toHaveTextContent(
      'Desenvolvedor Full Stack Júnior · Caeté, MG'
    );
    expect(document.documentElement.lang).toBe('pt-BR');
    expect(document.title).toBe('Tharcio Santos · Desenvolvedor full stack júnior');
  });
});
