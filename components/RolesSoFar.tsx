// Newest first. `from` and `to` are [year, month]; leave `to` out for a current role (with no `from`, no dates are shown).
const ROLES: { company: string; role: string; from?: [number, number]; to?: [number, number] }[] = [
  { company: 'Purdue University', role: 'Graduate TA (UX Studios I, II & III)', from: [2025, 1], to: [2026, 5] },
  { company: 'Frogslayer', role: 'UX Designer', from: [2025, 8], to: [2025, 12] },
  { company: 'Toss the Coin', role: 'UX Content Designer', from: [2023, 3], to: [2024, 4] },
  { company: 'Anko GCC', role: 'Content Designer', from: [2022, 8], to: [2023, 3] },
];

// "2023 - 2024, (1y 2mos)": both end months are counted. A current role is measured up to the day the site was last built.
function period(from: [number, number], to?: [number, number]) {
  const now = new Date();
  const [y, m] = to ?? [now.getFullYear(), now.getMonth() + 1];
  const total = (y - from[0]) * 12 + (m - from[1]) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const length = [years && `${years}y`, months && `${months} ${months === 1 ? 'mo' : 'mos'}`].filter(Boolean).join(' ');
  const span = !to ? `${from[0]} - Present` : to[0] === from[0] ? `${from[0]}` : `${from[0]} - ${to[0]}`;
  return `${span}, (${length})`;
}

// The same type as the page's "A little about me" heading
const headlineCls = 'text-[26px] sm:text-[30px] lg:text-[36px]';
const headlineStyle = { fontFamily: "'Dreamer TM', serif", fontFeatureSettings: '"ss01"', letterSpacing: '0.07em', lineHeight: 1.15, color: 'var(--text)' };

const textCls = 'text-[14px] sm:text-[15px] lg:text-[16px] leading-relaxed';
const font = { fontFamily: 'var(--font-dm-sans)', color: 'var(--text)' };
const soft = { fontStyle: 'italic', opacity: 0.55 } as const;

export default function RolesSoFar() {
  return (
    <section aria-labelledby="roles-heading" className={`${textCls} mt-14`} style={font}>
      <h2 id="roles-heading" className={`${headlineCls} mb-4`} style={headlineStyle}>
        Roles so far<span style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 700 }}>,</span>
      </h2>

      {/* From tablet up the rows share three columns (company, title, dates); on phones the title and dates sit under the company */}
      <ul className="flex flex-col gap-3 md:grid md:grid-cols-[auto_1fr_auto] md:gap-x-5 md:gap-y-1.5">
        {ROLES.map(({ company, role, from, to }) => (
          <li key={company} className="flex flex-col md:col-span-3 md:grid md:grid-cols-subgrid md:items-center">
            <span className="md:whitespace-nowrap">{company}</span>
            <span style={soft}>{role}</span>
            <span className="md:text-right md:whitespace-nowrap" style={soft}>{from && period(from, to)}</span>
          </li>
        ))}
      </ul>

      <p className="mt-6 font-semibold">Currently: Growing my portfolio with new experiments and projects, volunteering, and looking for my next team :)</p>
    </section>
  );
}
