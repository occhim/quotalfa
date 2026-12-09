import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

const label = { fp: 'PERSONAL FINANCE', trading: 'TRADING', macro: 'MARKETS & MACRO', tools: 'FREE CALCULATOR', ea: 'EXPERT ADVISORS' };
const labelIt = { fp: 'FINANZA PERSONALE', trading: 'TRADING', macro: 'MERCATI & MACRO', tools: 'CALCOLATORE GRATUITO', ea: 'EXPERT ADVISOR' };

export function ogImage({ title, kind, lang = 'en', footer }) {
  const tag = kind ? (lang === 'it' ? labelIt : label)[kind] : null;
  const size = title.length > 70 ? 56 : title.length > 45 ? 64 : 74;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: 'linear-gradient(135deg, #07142A 0%, #0D2140 60%, #12294D 100%)', color: '#EEF3F9' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 12, background: '#1FD1A5', color: '#07142A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, fontWeight: 700 }}>Q</div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>QuotAlfa</div>
          {tag && <div style={{ marginLeft: 'auto', fontSize: 20, letterSpacing: 4, color: '#1FD1A5' }}>{tag}</div>}
        </div>
        <div style={{ display: 'flex', fontSize: size, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 1050 }}>{title}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 24, color: '#8FA6C2' }}>
          <div style={{ width: 48, height: 4, background: '#1FD1A5' }} />
          {footer || 'quotalfa.com'}
        </div>
      </div>
    ),
    ogSize,
  );
}
