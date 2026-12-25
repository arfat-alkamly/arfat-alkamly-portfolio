import { ImageResponse } from 'next/og';

export const alt = 'Arfat Alkamli — Cybersecurity & Software Engineering Portfolio';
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
          justifyContent: 'space-between',
          padding: '68px 76px',
          background: 'linear-gradient(135deg, #ffffff 0%, #f1f8fd 55%, #dff0fa 100%)',
          color: '#0b2e46',
          fontFamily: 'Arial, sans-serif',
          borderTop: '10px solid #0b2e46',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <div
              style={{
                width: '58px',
                height: '58px',
                borderRadius: '14px',
                background: 'linear-gradient(145deg, #0b2e46, #17618e)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px',
                fontWeight: 700,
                letterSpacing: '2px',
              }}
            >
              AK
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '3px', color: '#0b2e46' }}>
                ARFAT ALKAMLI
              </span>
              <span style={{ fontSize: '15px', color: '#0369a1', marginTop: '2px' }}>
                Independent Technology Portfolio
              </span>
            </div>
          </div>
          <div
            style={{
              padding: '10px 20px',
              borderRadius: '999px',
              background: '#e0f2fe',
              color: '#0f4c75',
              fontSize: '16px',
              fontWeight: 700,
              letterSpacing: '1px',
            }}
          >
            arfat-phi.vercel.app
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '74px', fontWeight: 800, color: '#0b2e46', lineHeight: 1.05, letterSpacing: '-2px' }}>
            Arfat Alkamli
          </div>
          <div style={{ fontSize: '34px', fontWeight: 600, color: '#0284c7' }}>
            Cybersecurity & Networks · Software Engineering
          </div>
          <div style={{ fontSize: '22px', color: '#4b6579', marginTop: '6px' }}>
            Building Systems. Securing the Future.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            paddingTop: '24px',
            borderTop: '2px solid #cbe2f0',
            fontSize: '19px',
            color: '#0f4c75',
            fontWeight: 600,
          }}
        >
          <span>Security Research</span>
          <span style={{ color: '#0284c7' }}>•</span>
          <span>Defensive Security</span>
          <span style={{ color: '#0284c7' }}>•</span>
          <span>Applied Software</span>
          <span style={{ color: '#0284c7' }}>•</span>
          <span>Digital Forensics</span>
        </div>
      </div>
    ),
    size,
  );
}
