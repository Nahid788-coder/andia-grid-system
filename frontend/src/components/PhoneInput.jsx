import { useState, useRef, useEffect } from 'react';

const COUNTRIES = [
    { code: '+91', iso: 'in', name: 'India', len: 10 },
    { code: '+1', iso: 'us', name: 'United States', len: 10 },
    { code: '+44', iso: 'gb', name: 'United Kingdom', len: 10 },
    { code: '+971', iso: 'ae', name: 'UAE', len: 9 },
    { code: '+61', iso: 'au', name: 'Australia', len: 9 },
    { code: '+1', iso: 'ca', name: 'Canada', len: 10 },
    { code: '+65', iso: 'sg', name: 'Singapore', len: 8 },
    { code: '+92', iso: 'pk', name: 'Pakistan', len: 10 },
    { code: '+880', iso: 'bd', name: 'Bangladesh', len: 10 },
    { code: '+977', iso: 'np', name: 'Nepal', len: 10 },
    { code: '+94', iso: 'lk', name: 'Sri Lanka', len: 9 },
    { code: '+49', iso: 'de', name: 'Germany', len: 11 },
    { code: '+33', iso: 'fr', name: 'France', len: 9 },
    { code: '+81', iso: 'jp', name: 'Japan', len: 10 },
    { code: '+86', iso: 'cn', name: 'China', len: 11 },
    { code: '+60', iso: 'my', name: 'Malaysia', len: 9 },
    { code: '+62', iso: 'id', name: 'Indonesia', len: 10 },
    { code: '+66', iso: 'th', name: 'Thailand', len: 9 },
    { code: '+27', iso: 'za', name: 'South Africa', len: 9 },
    { code: '+34', iso: 'es', name: 'Spain', len: 9 },
    { code: '+39', iso: 'it', name: 'Italy', len: 10 },
    { code: '+31', iso: 'nl', name: 'Netherlands', len: 9 },
    { code: '+966', iso: 'sa', name: 'Saudi Arabia', len: 9 },
    { code: '+972', iso: 'il', name: 'Israel', len: 9 },
    { code: '+90', iso: 'tr', name: 'Turkey', len: 10 },
];

const flagUrl = (iso) => `https://flagcdn.com/w40/${iso}.png`;
const DEFAULT_COUNTRY = COUNTRIES.find((c) => c.iso === 'us');

export default function PhoneInput({ value = '', onChange, required, name = 'phone' }) {
    const parseInitial = () => {
        const sorted = [...COUNTRIES].sort((a, b) => b.code.length - a.code.length);
        const match = sorted.find((c) => value.startsWith(c.code));
        if (match) return { country: match, number: value.slice(match.code.length).replace(/\D/g, '') };
        return { country: DEFAULT_COUNTRY, number: value.replace(/\D/g, '') };
    };

    const [country, setCountry] = useState(parseInitial().country);
    const [number, setNumber] = useState(parseInitial().number);
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');
    const wrapRef = useRef(null);

    useEffect(() => {
        const onClick = (e) => {
            if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener('mousedown', onClick);
        return () => document.removeEventListener('mousedown', onClick);
    }, []);

    const propagate = (c, n) => onChange?.({ target: { name, value: n ? `${c.code} ${n}` : '' } });

    const handleNumber = (e) => {
        const digits = e.target.value.replace(/\D/g, '').slice(0, country.len);
        setNumber(digits);
        propagate(country, digits);
    };

    const selectCountry = (c) => {
        setCountry(c);
        setOpen(false);
        setSearch('');
        const trimmed = number.slice(0, c.len);
        setNumber(trimmed);
        propagate(c, trimmed);
    };

    const isValid = number.length === 0 || number.length === country.len;
    const filtered = search.trim()
        ? COUNTRIES.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.code.includes(search))
        : COUNTRIES;

    return (
        <div ref={wrapRef} style={{ position: 'relative' }}>
            <div style={{
                display: 'flex', alignItems: 'stretch',
                borderBottom: `1px solid ${isValid ? 'var(--dim)' : 'var(--pink)'}`,
            }}>
                <button type="button" onClick={() => setOpen((o) => !o)} style={{
                    display: 'inline-flex', alignItems: 'center', gap: 9, padding: '12px 14px 12px 0',
                    color: 'var(--ink)', fontSize: 14, fontWeight: 500,
                    borderRight: '1px solid var(--bg-3)',
                    marginRight: 14, fontFamily: 'inherit',
                }}>
                    <img src={flagUrl(country.iso)} alt="" width={22} height={16} style={{ display: 'block', objectFit: 'cover' }} />
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}>{country.code}</span>
                    <i className="fas fa-chevron-down" style={{ fontSize: 9, opacity: 0.5 }}></i>
                </button>
                <input
                    type="tel" name={name} value={number} onChange={handleNumber}
                    placeholder={`${country.len}-digit number`}
                    required={required}
                    pattern={`\\d{${country.len}}`}
                    maxLength={country.len}
                    inputMode="numeric"
                    style={{ flex: 1, border: 'none', borderBottom: 'none', padding: '14px 0', fontSize: 16 }}
                />
            </div>
            {!isValid && (
                <p style={{ fontSize: 11, color: 'var(--pink)', marginTop: 6, fontFamily: 'JetBrains Mono, monospace', letterSpacing: 1, textTransform: 'uppercase' }}>
                    Enter exactly {country.len} digits for {country.name}
                </p>
            )}
            {open && (
                <div style={{
                    position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0,
                    background: 'var(--bg-2)', border: '1px solid var(--dim)',
                    maxHeight: 320, overflow: 'hidden', display: 'flex', flexDirection: 'column', zIndex: 50,
                }}>
                    <div style={{ padding: 10, borderBottom: '1px solid var(--dim)' }}>
                        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search country..." autoFocus
                            style={{ padding: '8px 12px', fontSize: 13, borderBottom: '1px solid var(--bg-3)' }} />
                    </div>
                    <div style={{ overflowY: 'auto', flex: 1 }}>
                        {filtered.map((c, i) => (
                            <button key={i} type="button" onClick={() => selectCountry(c)} style={{
                                width: '100%', display: 'grid', gridTemplateColumns: '24px 1fr auto',
                                alignItems: 'center', gap: 12, padding: '10px 14px',
                                background: country.iso === c.iso ? 'rgba(250,255,0,0.08)' : 'transparent',
                                color: 'var(--ink)', fontSize: 13, textAlign: 'left',
                                borderBottom: '1px solid var(--bg-3)',
                            }}>
                                <img src={flagUrl(c.iso)} alt="" width={22} height={16} loading="lazy" />
                                <span>{c.name}</span>
                                <span style={{ color: 'var(--ink-3)', fontFamily: 'JetBrains Mono, monospace', fontSize: 11 }}>{c.code}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
