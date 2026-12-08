// Médaille dorée « agréé par l'État », reprise de l'affiche du client.
// Rosette à 12 pointes calculée une fois (rendu serveur, déterministe).
const rosette = Array.from({ length: 24 }, (_, i) => {
  const angle = (i * Math.PI) / 12 - Math.PI / 2;
  const radius = i % 2 === 0 ? 11.5 : 9.6;
  return `${(12 + radius * Math.cos(angle)).toFixed(2)},${(12 + radius * Math.sin(angle)).toFixed(2)}`;
}).join(" ");

export function Seal({ label }: { label: string }) {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full bg-panel py-1.5 ps-1.5 pe-4 text-[0.9375rem] font-semibold text-ink shadow-[0_0_0_1px_var(--line)]">
      <svg viewBox="0 0 24 24" className="size-7 shrink-0" aria-hidden="true">
        <polygon points={rosette} fill="var(--seal)" />
        <circle cx="12" cy="12" r="7.2" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="0.8" />
        <path
          d="M8.6 12.3l2.3 2.3 4.6-4.9"
          fill="none"
          stroke="#fff"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label}
    </p>
  );
}
