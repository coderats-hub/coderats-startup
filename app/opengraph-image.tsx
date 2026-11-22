import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'CodeRats. Nenhuma versão é definitiva.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 96px',
          background: '#000000',
          color: '#f2f2f0',
        }}
      >
        <div style={{ display: 'flex', fontSize: 34, color: '#8c8c88', textDecoration: 'line-through' }}>
          − Esta é a versão final.
        </div>
        <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, letterSpacing: '-0.04em', marginTop: 24 }}>
          + Nenhuma versão é definitiva.
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#b3b3ae', marginTop: 48 }}>CodeRats</div>
      </div>
    ),
    size,
  );
}
