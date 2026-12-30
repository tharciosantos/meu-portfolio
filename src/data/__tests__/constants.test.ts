import { describe, it, expect } from 'vitest';
import * as constants from '../constants';

describe('constants', () => {
  it('mantém os links principais sincronizados com SECTION_IDS', () => {
    expect(constants.navLinks.map((link) => link.href)).toEqual([
      '#projetos',
      '#processo',
      '#sobre',
      '#contato',
    ]);
    constants.navLinks.forEach((link) => {
      const id = constants.sectionIdFromHref(link.href);
      expect(constants.SECTION_IDS).toContain(id);
    });
  });

  it('não expõe constantes de telefone ou WhatsApp', () => {
    expect('WHATSAPP_URL' in constants).toBe(false);
    expect('WHATSAPP_NUMBER' in constants).toBe(false);
  });

  it('aponta para o currículo em public/', () => {
    expect(constants.RESUME_URL).toBe('/curriculo-tharcio-santos.pdf');
  });
});
