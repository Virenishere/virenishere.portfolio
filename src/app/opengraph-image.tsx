import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt =
  'Virender Prasad — AI & Full-Stack Engineer (Python, FastAPI, Node.js)';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#000000',
          color: '#ffffff',
          padding: '64px',
          border: '4px solid #86efac',
          fontFamily: 'monospace',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            fontSize: 26,
            color: '#86efac',
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: '9999px',
              backgroundColor: '#86efac',
            }}
          />
          <span>virenishere@portfolio:~$ whoami</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: '#ffffff',
            }}
          >
            Virender Prasad
          </div>
          <div
            style={{
              fontSize: 36,
              color: '#86efac',
              fontWeight: 600,
            }}
          >
            AI &amp; Full-Stack Engineer
          </div>
          <div
            style={{
              fontSize: 24,
              color: '#d1d5db',
              maxWidth: '960px',
              lineHeight: 1.4,
            }}
          >
            1.5+ years building AI-powered applications, SaaS platforms &amp;
            event-driven backend systems.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #86efac40',
            paddingTop: '28px',
            fontSize: 22,
          }}
        >
          <div style={{ display: 'flex', gap: '18px', color: '#86efac' }}>
            <span>Python</span>
            <span>•</span>
            <span>FastAPI</span>
            <span>•</span>
            <span>Node.js</span>
            <span>•</span>
            <span>TypeScript</span>
            <span>•</span>
            <span>React</span>
          </div>
          <div style={{ color: '#ffffff' }}>virenishere.vercel.app</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
