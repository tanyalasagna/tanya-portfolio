// A centred call-to-action line, set in parentheses like the other "(Click to expand)" hints
export default function HintPrompt({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`text-center text-[15px] lg:text-[16px] leading-relaxed ${className}`}
      style={{ fontFamily: 'var(--font-dm-sans)', fontStyle: 'normal', color: 'var(--text)' }}
    >
      ({children})
    </p>
  );
}
