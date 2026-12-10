import Newsletter from './Newsletter';

export default function LeadBand({ lang }) {
  const it = lang === 'it';
  return (
    <section className="night rounded-[32px] p-8 sm:p-14">
      <div className="glow-blue -right-32 -top-40 h-[520px] w-[520px] opacity-80" aria-hidden="true" />
      <div className="relative grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="text-[13px] font-bold text-[#1FD1A5]">{it ? 'Lead magnet · PDF stampabile' : 'Free download · printable PDF'}</p>
          <h2 className="h2 mt-3 text-white">{it ? 'La Checklist Pre-Trade in 21 punti' : 'The 21-Point Pre-Trade Checklist'}</h2>
          <p className="mt-4 text-base leading-relaxed text-nightmute">
            {it
              ? 'Il controllo che fai prima di ogni ordine: contesto, setup, rischio, esecuzione e revisione. Più il piano di rischio in una pagina e il modello di diario.'
              : 'The check you run before every order: context, setup, risk, execution and review. Plus a one-page risk plan and a journal template.'}
          </p>
        </div>
        <Newsletter lang={lang} dark />
      </div>
    </section>
  );
}
