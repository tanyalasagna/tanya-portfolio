// Newest first. `from` and `to` are [year, month]; leave `to` out for a current role (with no `from`, no dates are shown).
const ROLES: { company: string; role: string; short?: string; detail?: string; from?: [number, number]; to?: [number, number] }[] = [
  { company: 'Purdue University', role: 'Teaching Assistant', detail: '- UX Studios', from: [2025, 1], to: [2026, 5] },
  { company: 'Frogslayer', role: 'UX Designer', from: [2025, 8], to: [2025, 12] },
  { company: 'Toss the Coin', role: 'UX Content Designer', from: [2023, 3], to: [2024, 4] },
  { company: 'Anko GCC', role: 'Content Designer', from: [2022, 8], to: [2023, 3] },
];

// "2023 - 2024, (1y 2mos)": both end months are counted. A current role is measured up to the day the site was last built.
function Period({ from, to }: { from: [number, number]; to?: [number, number] }) {
  const now = new Date();
  const [y, m] = to ?? [now.getFullYear(), now.getMonth() + 1];
  const total = (y - from[0]) * 12 + (m - from[1]) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const length = [years && `${years}y`, months && `${months} ${months === 1 ? 'mo' : 'mos'}`].filter(Boolean).join(' ');
  const span = !to ? `${from[0]} - Present` : to[0] === from[0] ? `${from[0]}` : `${from[0]} - ${to[0]}`;
    return (
    <>
      <span className="whitespace-nowrap lg:block min-[87.5rem]:inline">{span},</span>{' '}
      <span className="whitespace-nowrap lg:block min-[87.5rem]:inline">({length})</span>
    </>
  );
}

// The same type as the page's "A little about me" heading
const headlineCls = 'text-[26px] sm:text-[29px] lg:text-[32px]';
const headlineStyle = { fontFamily: "'Dreamer TM', serif", fontFeatureSettings: '"ss01"', letterSpacing: '0.07em', lineHeight: 1.15, color: 'var(--text)' };

const textCls = 'text-[15px] lg:text-[16px] leading-relaxed';
const font = { fontFamily: 'var(--font-dm-sans)', color: 'var(--text)' };
// The grey for the institutions and dates: in the same grey as the bio in the left panel (the muted colour at 80%)
const soft = { fontStyle: 'italic', fontWeight: 350, color: 'var(--text-muted)', opacity: 0.8 } as const;
// The dates are the same grey but upright
const softDate = { ...soft, fontStyle: 'normal' } as const;
// The institutions are in that grey too; the roles are in the darker main text colour. Both upright.
const softName = softDate;
const darkRole = { fontStyle: 'normal', fontWeight: 400, color: 'var(--text)' } as const;

// A four-leaf clover for luck: the same shape and thin line as the Lucide icons in the photo captions above, with its leaves filled pastel green.
const LEAVES = 'M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12';

function PastelClover() {
  return (
    <svg aria-hidden width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: 'middle', position: 'relative', top: -1, margin: '0 1px' }}>
      <path d={LEAVES} fill="#B2E89A" />
      <path d="M16.17 7.83 2 22" />
      <path d="m7.83 7.83 8.34 8.34" />
    </svg>
  );
}

export default function RolesSoFar() {
  return (
    <section aria-labelledby="roles-heading" className={`${textCls} mt-16 md:mt-20 xl:grid xl:grid-cols-subgrid xl:col-span-2 xl:items-baseline`} style={font}>
      <h2 id="roles-heading" className={`${headlineCls} mb-4 xl:mb-0 xl:col-start-1`} style={headlineStyle}>
        Roles so far
      </h2>

      {/* On phones: two columns, company and title, with the dates under the title. From 640px up the dates get a third column */}
      {/* From 640px up the spare width is shared equally between the two gaps, so the three columns are evenly spaced. The type is a step smaller on phones so each title fits on one line */}
      <ul className="xl:col-start-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-[15px] lg:text-[16px] sm:grid-cols-[auto_auto_auto] sm:justify-between sm:gap-x-4 sm:gap-y-1.5 xl:gap-x-5">
        {ROLES.map(({ company, role, short, detail, from, to }) => (
          <li key={company} className="col-span-2 grid grid-cols-subgrid items-start sm:col-span-3 sm:items-center">
            <span className="whitespace-nowrap" style={softName}>{company}</span>
            {/* `short` replaces the title below 1400px. On phones the title and its detail always stay on one line */}
            <span className="min-[360px]:whitespace-nowrap" style={darkRole}>
              {short ? <><span className="min-[1400px]:hidden">{short}</span><span className="hidden min-[87.5rem]:inline">{role}</span></> : role}
              {detail && <> <span className="sm:inline-block">{detail}</span></>}
            </span>
            <span className="col-start-2 sm:col-start-auto sm:text-right min-[87.5rem]:whitespace-nowrap" style={softDate}>{from && <Period from={from} to={to} />}</span>
          </li>
        ))}
        {/* A last row in the same columns, set further apart from the roles (32px). Below 1280px the sentence fills the titles column (on phones, 80% of it). From 1280px up it is broken into three set lines, a little wider than the titles column; its zero width stops it from stretching that column. */}
        <li className="col-span-2 mt-5 grid grid-cols-subgrid items-start sm:col-span-3 sm:mt-[26px]">
          <span style={{ fontStyle: 'italic' }}>Currently:</span>
          <span className="w-0 min-w-[80%] sm:min-w-full xl:min-w-0 xl:whitespace-nowrap" style={{ fontStyle: 'normal' }}>
            Growing this portfolio with new <br className="hidden xl:inline" />
            experiments and projects, volunteering, <br className="hidden xl:inline" />
            and looking for my next{' '}
            {/* The clover stays on the same line as the last word */}
            <span className="whitespace-nowrap">team! <PastelClover /></span>
          </span>
        </li>
      </ul>
    </section>
  );
}
