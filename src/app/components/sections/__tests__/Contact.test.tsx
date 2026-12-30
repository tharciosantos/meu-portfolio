import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from '../Contact';
import { LanguageProvider } from '../../LanguageProvider';

type IntersectionCallback = (entries: Array<{ isIntersecting: boolean }>) => void;

describe('Contact', () => {
  let intersectionCallback: IntersectionCallback | null = null;
  let disconnectMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    intersectionCallback = null;
    disconnectMock = vi.fn();

    class IntersectionObserverMock {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = disconnectMock;
      constructor(cb: IntersectionCallback) {
        intersectionCallback = cb;
      }
    }

    Object.defineProperty(globalThis, 'IntersectionObserver', {
      configurable: true,
      writable: true,
      value: IntersectionObserverMock,
    });

    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
      configurable: true,
      writable: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('apresenta chamada, canais permitidos e rodapé com ano automático sem WhatsApp', () => {
    render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>
    );

    expect(screen.getByRole('heading', { level: 2, name: 'Contato' })).toBeInTheDocument();
    expect(screen.getByText('Tem um problema interessante para resolver?')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Vamos conversar.' })).toBeInTheDocument();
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
    const resumeLink = screen.getByRole('link', { name: 'Baixar currículo' });
    expect(resumeLink).toHaveAttribute('href', '/curriculo-tharcio-santos.pdf');
    expect(resumeLink).toHaveAttribute('download');
    expect(screen.queryByText(/whatsapp/i)).not.toBeInTheDocument();
    expect(screen.getByText('tharciosantos09@gmail.com')).toBeInTheDocument();

    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveTextContent(`© ${new Date().getFullYear()} Tharcio Santos · Caeté, MG`);
  });

  it('copia o e-mail, atualiza o botão temporariamente e exibe confirmação acessível', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>
    );

    const copyBtn = screen.getByRole('button', { name: 'Copiar e-mail' });
    await user.click(copyBtn);

    expect(copyBtn).toHaveTextContent('Copiado');
    const feedback = await screen.findByText('E-mail copiado.');
    expect(feedback).toBeInTheDocument();
    expect(feedback).toHaveClass('cta-copied');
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

  it('revela o bloco ao entrar no viewport, pausa a deriva fora da tela ou com aba oculta e limpa recursos', () => {
    const { container, unmount } = render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>
    );

    const cta = container.querySelector<HTMLDivElement>('.cta')!;
    expect(cta).toHaveClass('wait');
    expect(cta).toHaveAttribute('data-ambient', 'paused');

    act(() => {
      intersectionCallback?.([{ isIntersecting: true }]);
    });
    expect(cta).not.toHaveClass('wait');
    expect(cta).toHaveAttribute('data-ambient', 'running');

    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      value: 'hidden',
    });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(cta).toHaveAttribute('data-ambient', 'paused');

    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      value: 'visible',
    });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(cta).toHaveAttribute('data-ambient', 'running');

    act(() => {
      intersectionCallback?.([{ isIntersecting: false }]);
    });
    expect(cta).not.toHaveClass('wait');
    expect(cta).toHaveAttribute('data-ambient', 'paused');

    unmount();
    expect(disconnectMock).toHaveBeenCalled();
  });
});
