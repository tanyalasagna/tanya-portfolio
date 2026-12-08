'use client';
import { useState } from 'react';
import { setEnabled } from 'cuelume';
import { Volume2, VolumeX } from 'lucide-react';

// The speaker in the desktop footer (no circle): the same grey as the clock line, the site's dark on hover. Click to mute or unmute the UI sounds.
export default function SoundToggle() {
  const [on, setOn] = useState(true);

  const toggle = () => {
    const next = !on;
    setOn(next);
    setEnabled(next);
  };

  return (
    <button
      onClick={e => { e.stopPropagation(); toggle(); }}
      aria-label={on ? 'Mute sounds' : 'Unmute sounds'}
      title={on ? 'Mute sounds' : 'Unmute sounds'}
      className="text-[var(--text-muted)] opacity-60 hover:text-[var(--text)] hover:opacity-100 transition-[color,opacity] duration-150"
      style={{ cursor: 'pointer', background: 'none', border: 'none', padding: 0, display: 'flex', alignItems: 'center' }}
    >
      {on ? <Volume2 size={18} strokeWidth={1.5} aria-hidden /> : <VolumeX size={18} strokeWidth={1.5} aria-hidden />}
    </button>
  );
}
