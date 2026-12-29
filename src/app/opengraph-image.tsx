import { ImageResponse } from 'next/og';
import { SITE_URL } from '@/data/constants';
import { TEST_COUNTS } from '@/data/testCounts';

export const alt = 'Tharcio Santos · Desenvolvedor full stack júnior';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const DOMAIN = SITE_URL.replace(/^https?:\/\//, '');

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#0b0b0c',
        backgroundImage: 'radial-gradient(#262628 1.5px, transparent 1.5px)',
        backgroundSize: '24px 24px',
        color: '#ededec',
        padding: '60px 64px',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 500, color: '#8a8a8a' }}>{DOMAIN}</div>
        <div
          style={{
            display: 'flex',
            border: '1px solid #262628',
            borderRadius: 99,
            background: '#111113',
            color: '#8ff0b5',
            padding: '10px 20px',
            fontSize: 20,
            fontWeight: 600,
          }}
        >
          Desenvolvedor full stack júnior · Caeté, MG
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div
          style={{
            maxWidth: 960,
            fontSize: 80,
            lineHeight: 1.04,
            fontWeight: 700,
            letterSpacing: '-0.03em',
          }}
        >
          Tharcio Santos
        </div>
        <div style={{ maxWidth: 920, color: '#999999', fontSize: 30, lineHeight: 1.38 }}>
          Construo aplicações web com controle de acesso, banco relacional e testes automatizados.
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          border: '1px solid #262628',
          borderRadius: 16,
          background: '#111113',
          padding: '18px 24px',
          fontSize: 21,
          color: '#ededec',
        }}
      >
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span style={{ fontWeight: 700 }}>ManutFlow</span>
          <span style={{ color: '#8ff0b5' }}>{TEST_COUNTS.manutflow.total} testes</span>
        </div>
        <span style={{ color: '#444448' }}>·</span>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span style={{ fontWeight: 700 }}>HelpFlow</span>
          <span style={{ color: '#8ff0b5' }}>
            {TEST_COUNTS.helpflow.unit} + {TEST_COUNTS.helpflow.e2e} E2E
          </span>
        </div>
        <span style={{ color: '#444448' }}>·</span>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span style={{ fontWeight: 700 }}>DevLinks</span>
          <span style={{ color: '#8ff0b5' }}>{TEST_COUNTS.devlinks.api} testes</span>
        </div>
      </div>
    </div>,
    size
  );
}
