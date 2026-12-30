import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NavbarClient } from '../NavbarClient';

const { usePathnameMock } = vi.hoisted(() => ({
  usePathnameMock: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  usePathname: usePathnameMock,
}));

describe('NavbarClient', () => {
  beforeEach(() => {
    usePathnameMock.mockReset();
    usePathnameMock.mockReturnValue('/');
  });

  it('renderiza os links compactos na ordem definitiva e o botão de idioma na Home', () => {
    render(<NavbarClient />);

    const nav = screen.getByRole('navigation', { name: 'Principal' });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Projetos' })).toHaveAttribute('href', '#projetos');
    expect(screen.getByRole('link', { name: 'Processo' })).toHaveAttribute('href', '#processo');
    expect(screen.getByRole('link', { name: 'Sobre' })).toHaveAttribute('href', '#sobre');
    expect(screen.getByRole('link', { name: 'Contato' })).toHaveAttribute('href', '#contato');
    expect(screen.getByRole('button', { name: 'Switch to English' })).toHaveTextContent('EN');
  });

  it('prefixa os links com / fora da Home para retornar às seções principais', () => {
    usePathnameMock.mockReturnValue('/projetos/manutflow');

    render(<NavbarClient />);

    expect(screen.getByRole('link', { name: 'Projetos' })).toHaveAttribute('href', '/#projetos');
    expect(screen.getByRole('link', { name: 'Processo' })).toHaveAttribute('href', '/#processo');
    expect(screen.getByRole('link', { name: 'Sobre' })).toHaveAttribute('href', '/#sobre');
    expect(screen.getByRole('link', { name: 'Contato' })).toHaveAttribute('href', '/#contato');
  });
});
