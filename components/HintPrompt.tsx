// A centred italic call-to-action line, set in parentheses like the other "(Click to expand)" hints
export default function HintPrompt({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`text-center text-[15px] sm:text-[16px] lg:text-[18px] leading-relaxed ${className}`}
      style={{ fontFamily: 'var(--font-dm-sans)', fontStyle: 'italic', color: 'var(--text)' }}
    >
      ({children})
    </p>
  );
}
