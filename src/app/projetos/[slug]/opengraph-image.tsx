import { ImageResponse } from 'next/og';
import { projects } from '@/data/projects';
import { SITE_URL } from '@/data/constants';

export const alt = 'Estudo de caso - Tharcio Santos';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export function generateStaticParams() {
  return projects
    .filter((project) => project.kind === 'featured')
    .map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  const title = project?.title ?? 'Tharcio Santos';
  const description = project?.cardDescription ?? project?.description ?? 'Estudo de caso';
  const meta = project?.cardMeta ?? 'Next.js · React · PostgreSQL';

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
          Estudo de caso
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ color: '#8a8a8a', fontSize: 26, fontWeight: 500 }}>{meta}</div>
        <div
          style={{
            maxWidth: 960,
            fontSize: 66,
            lineHeight: 1.08,
            fontWeight: 700,
            letterSpacing: '-0.03em',
          }}
        >
          {title}
        </div>
        <div style={{ maxWidth: 960, color: '#999999', fontSize: 32, lineHeight: 1.35 }}>
          {description}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '16px', color: '#8a8a8a', fontSize: 24 }}>
        <span>{SITE_URL.replace(/^https?:\/\//, '')}</span>
        <span>·</span>
        <span>Projeto publicado</span>
      </div>
    </div>,
    size
  );
}
