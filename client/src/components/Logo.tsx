/* Symbole : trois noeuds relies formant une silhouette de bouclier ouverte,
   traversee par un curseur « > » implicite. */
export function Marque({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="flex items-center gap-2.5">
        <svg
          viewBox="0 0 28 28"
          className="h-6 w-6 shrink-0"
          aria-hidden="true"
          fill="none"
        >
          <path
            d="M14 2.6 24.2 7.4v8.1c0 4.2-3.9 8.3-10.2 10.9C7.7 23.8 3.8 19.7 3.8 15.5V7.4Z"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="m10.4 10.6 3.9 3.8-3.9 3.8"
            stroke="var(--color-signal)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="4.4" r="1.9" fill="var(--color-link)" />
          <circle cx="4.6" cy="18.2" r="1.9" fill="currentColor" />
          <circle cx="23.4" cy="18.2" r="1.9" fill="currentColor" />
        </svg>
        <span className="font-mono text-[0.9rem] font-600 tracking-[0.06em] text-chalk">
          NET<span className="text-signal">/</span>ARCHIVE
        </span>
      </span>
    </span>
  );
}
