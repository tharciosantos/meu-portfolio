import { ImageResponse } from 'next/og';

export const alt = 'Tharcio Santos · Desenvolvedor full stack júnior';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#0b0b0c',
        color: '#ededec',
        padding: '64px',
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
        <div style={{ fontSize: 28, fontWeight: 700, color: '#ededec' }}>Tharcio Santos</div>
        <div
          style={{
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

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div
          style={{
            maxWidth: 960,
            fontSize: 72,
            lineHeight: 1.08,
            fontWeight: 700,
            letterSpacing: '-0.03em',
          }}
        >
          Tharcio Santos
        </div>
        <div style={{ maxWidth: 960, color: '#999999', fontSize: 32, lineHeight: 1.35 }}>
          Construo aplicações web com controle de acesso, banco relacional e testes automatizados.
        </div>
      </div>

      <div style={{ display: 'flex', gap: '16px', color: '#8a8a8a', fontSize: 24 }}>
        <span>ManutFlow</span>
        <span>·</span>
        <span>HelpFlow</span>
        <span>·</span>
        <span>DevLinks</span>
      </div>
    </div>,
    size
  );
}
