import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from '../Contact';
import { LanguageProvider } from '../../LanguageProvider';

describe('Contact', () => {
  beforeEach(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
      configurable: true,
      writable: true,
    });
  });

  it('apresenta chamada, canais permitidos e rodapé com ano automático sem WhatsApp', () => {
    render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>
    );

    expect(screen.getByRole('heading', { level: 2, name: 'Contato' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Vamos conversar?' })).toBeInTheDocument();
    expect(
      screen.getByText('Estágio ou vaga júnior: presencial ou híbrido em BH e região, ou remoto.')
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Copiar e-mail' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/tharcio-santos-dev'
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/tharciosantos'
    );
    expect(screen.queryByText(/whatsapp/i)).not.toBeInTheDocument();
    expect(screen.getByText('tharciosantos09@gmail.com')).toBeInTheDocument();

    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveTextContent(`© ${new Date().getFullYear()} Tharcio Santos · Caeté, MG`);
  });

  it('copia o e-mail e exibe confirmação acessível', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Copiar e-mail' }));

    expect(await screen.findByText('E-mail copiado.')).toBeInTheDocument();
  });

  it('exibe fallback quando o clipboard falha', async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error('blocked'));

    render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Copiar e-mail' }));

    expect(
      await screen.findByText('Selecione e copie: tharciosantos09@gmail.com')
    ).toBeInTheDocument();
  });
});
