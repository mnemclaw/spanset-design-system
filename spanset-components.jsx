
// ─── SpanSet Design System (exact Figma values) ───────────────────────────────
const SS = {
  primary:   '#004B73',   // rgb(0,75,115) — dominant brand teal
  dark:      '#01334D',   // rgb(1,51,77)  — footer bottom bar
  bgGray:    '#F6F6F6',   // rgb(246,246,246) — section backgrounds
  white:     '#FFFFFF',
  black:     '#000000',
  text:      '#212529',   // rgb(33,37,41)
  gray:      '#848484',   // rgb(132,132,132)
  grayMid:   '#C4C4C4',   // rgb(196,196,196)
  border:    '#DEDEDE',   // rgb(222,226,230)
  lightBg:   '#FCFAFA',   // sidebar bg on PDP
};
const RC  = `'Roboto Condensed', sans-serif`;
const PAD = '0 90px'; // ~273/1920 scaled to 1440

// ─── Logo ─────────────────────────────────────────────────────────────────────
function Logo({ color = '#FFFFFF' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="252" height="31" viewBox="0 0 252 31" fill="none" style={{ display: 'block', flexShrink: 0 }}>
      <path d="M 116.187 8.664 L 128.856 8.665 C 130.307 8.671 131.397 8.732 132.533 9.314 C 134.998 10.565 135.961 13.197 135.961 15.45 C 135.961 17.709 134.998 20.344 132.533 21.593 C 131.222 22.26 129.973 22.241 128.159 22.241 L 121.642 22.24 L 121.642 31 L 116.187 31 L 116.187 8.664 Z M 225.027 8.077 C 226.096 8.08 227.033 8.097 227.854 8.183 C 229.501 8.35 233.885 9.174 233.885 15.171 C 233.885 15.701 233.861 16.19 233.816 16.643 L 219.936 16.643 C 219.936 17.29 220.217 18.082 220.909 18.405 C 221.374 18.621 222.642 18.621 225.044 18.621 C 226.859 18.621 229.079 18.56 230.65 18.549 C 231.722 18.542 232.759 18.542 233.451 18.542 C 232.347 22.13 229.404 22.089 227.868 22.194 C 226.938 22.255 225.849 22.263 224.604 22.264 L 223.113 22.263 C 222.048 22.26 221.121 22.244 220.3 22.161 C 218.654 21.992 214.271 21.17 214.271 15.171 C 214.271 9.175 218.654 8.35 220.3 8.183 C 221.121 8.097 222.059 8.08 223.129 8.077 L 225.027 8.077 Z M 88.234 0.104 L 115.097 0.106 L 115.097 5.014 L 88.44 5.015 C 87.952 5.015 87.379 5.047 87.066 5.215 C 86.358 5.595 86.23 6.232 86.23 6.838 C 86.23 7.445 86.358 8.08 87.066 8.462 C 87.379 8.627 87.952 8.664 88.44 8.664 L 107.295 8.664 C 109.11 8.664 110.356 8.643 111.669 9.315 C 114.133 10.566 115.097 13.196 115.097 15.45 C 115.097 17.709 114.133 20.344 111.669 21.593 C 110.356 22.26 109.11 22.241 107.295 22.241 L 80.435 22.24 L 80.435 17.248 L 107.093 17.248 C 107.58 17.248 108.155 17.215 108.467 17.048 C 109.175 16.67 109.301 16.031 109.301 15.423 C 109.301 14.819 109.175 14.18 108.467 13.803 C 108.155 13.633 107.58 13.602 107.093 13.602 L 88.234 13.602 C 86.421 13.602 85.175 13.62 83.862 12.954 C 81.398 11.701 80.435 9.07 80.435 6.81 C 80.435 4.554 81.398 2.002 83.862 0.753 C 85.175 0.085 86.421 0.104 88.234 0.104 Z M 156.585 8.664 L 156.585 22.24 L 144.614 22.241 L 143.917 22.241 C 142.467 22.234 141.378 22.171 140.239 21.593 C 137.776 20.344 136.814 17.709 136.814 15.45 C 136.814 13.197 137.776 10.565 140.239 9.314 C 141.378 8.732 142.467 8.671 143.917 8.665 L 156.585 8.664 Z M 186.472 0.104 L 213.504 0.106 L 213.504 5.014 L 186.676 5.015 C 186.189 5.015 185.616 5.047 185.304 5.215 C 184.594 5.595 184.466 6.232 184.466 6.838 C 184.466 7.445 184.594 8.08 185.304 8.462 C 185.616 8.627 186.189 8.664 186.676 8.664 L 205.704 8.664 C 207.516 8.664 208.762 8.643 210.078 9.315 C 212.54 10.566 213.504 13.196 213.504 15.45 C 213.504 17.709 212.54 20.344 210.078 21.593 C 208.762 22.26 207.516 22.241 205.704 22.241 L 178.807 22.24 L 178.807 17.248 L 205.501 17.248 C 205.987 17.248 206.561 17.215 206.874 17.048 C 207.582 16.67 207.71 16.031 207.71 15.423 C 207.71 14.819 207.582 14.18 206.874 13.803 C 206.561 13.633 205.987 13.602 205.501 13.602 L 186.472 13.602 C 184.659 13.602 183.411 13.62 182.098 12.954 C 179.635 11.701 178.671 9.07 178.671 6.81 C 178.671 4.554 179.635 2.002 182.098 0.753 C 183.411 0.085 184.659 0.104 186.472 0.104 Z M 174.289 9.314 C 176.753 10.565 177.384 13.026 177.54 13.813 C 177.689 14.564 177.716 15.461 177.716 16.27 L 177.716 22.24 L 172.149 22.24 L 172.149 15.63 C 172.148 14.9 172.094 14.246 171.313 13.801 C 171.006 13.626 170.427 13.602 169.938 13.602 L 163.76 13.602 L 163.76 22.24 L 158.307 22.24 L 158.307 8.664 L 169.916 8.664 C 171.73 8.664 172.976 8.643 174.289 9.314 Z M 240.448 1.074 L 240.448 8.777 L 251.125 8.777 L 251.125 13.602 L 240.448 13.602 L 240.448 14.901 C 240.448 15.758 240.392 16.539 241.284 17.048 C 241.59 17.224 242.17 17.248 242.656 17.248 L 251.125 17.248 L 251.125 22.24 L 242.079 22.24 C 240.556 22.233 239.194 22.171 238.054 21.592 C 235.593 20.342 235.326 18.036 235.17 17.25 C 235.019 16.499 234.993 15.441 234.993 14.633 L 234.993 1.074 L 240.448 1.074 Z M 26.625 17.317 L 26.625 22.133 L 0 22.133 L 0 17.317 L 26.625 17.317 Z M 64.788 17.315 L 64.788 22.133 L 38.163 22.133 L 38.163 17.315 L 64.788 17.315 Z M 127.954 13.602 L 121.642 13.602 L 121.642 17.248 L 127.954 17.248 C 128.443 17.248 129.016 17.215 129.329 17.047 C 130.038 16.669 130.166 16.031 130.166 15.423 C 130.166 14.819 130.038 14.18 129.329 13.801 C 129.016 13.634 128.443 13.602 127.954 13.602 Z M 151.131 13.602 L 144.819 13.602 C 144.33 13.602 143.757 13.634 143.443 13.801 C 142.736 14.18 142.609 14.819 142.609 15.423 C 142.609 16.031 142.736 16.669 143.443 17.047 C 143.757 17.215 144.33 17.248 144.819 17.248 L 151.131 17.248 L 151.131 13.602 Z M 224.528 11.654 L 223.924 11.654 C 223.226 11.655 222.402 11.662 222.402 11.662 C 221.824 11.662 221.133 11.702 220.819 11.871 C 220.112 12.25 219.887 13.021 219.887 13.626 L 228.537 13.626 C 228.537 13.021 228.311 12.25 227.603 11.871 C 227.291 11.702 226.599 11.662 226.021 11.662 L 225.974 11.662 C 225.791 11.66 225.119 11.655 224.528 11.654 Z M 248.348 0 C 250.371 0 252 1.547 252 3.446 C 252 5.366 250.371 6.894 248.348 6.894 C 246.318 6.894 244.68 5.366 244.68 3.446 C 244.68 1.547 246.318 0 248.348 0 Z M 248.348 0.543 C 246.644 0.543 245.274 1.846 245.274 3.428 C 245.274 5.048 246.644 6.349 248.348 6.349 C 250.045 6.349 251.408 5.048 251.408 3.428 C 251.408 1.846 250.045 0.543 248.348 0.543 Z M 248.503 1.504 C 249.24 1.504 249.96 1.693 249.96 2.525 C 249.96 3.12 249.631 3.488 249.029 3.619 L 250.023 5.367 L 249.396 5.367 L 248.424 3.674 L 247.563 3.674 L 247.563 5.367 L 246.988 5.367 L 246.988 1.504 L 248.503 1.504 Z M 26.665 0.093 L 26.665 4.909 L 0.04 4.909 L 0.04 0.093 L 26.665 0.093 Z M 64.828 0.091 L 64.828 4.909 L 38.203 4.909 L 38.203 0.091 L 64.828 0.091 Z M 248.528 1.966 L 247.563 1.966 L 247.563 3.213 L 248.416 3.213 C 249.239 3.213 249.43 2.896 249.43 2.518 C 249.43 2.083 249.015 1.988 248.625 1.97 L 248.528 1.966 Z" fill={color} fillRule="evenodd"/>
    </svg>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────
const NAV_ITEMS = ['Products', 'Services', 'Trainings', 'Know-How', 'News', 'Company'];

// ─── Drop helpers (used inside Header dropdown) ────────────────────────────────
function DropSwimlane({ label, icon, count }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '6px 16px', background: SS.bgGray, borderBottom: `1px solid ${SS.border}`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ fontSize: 11 }}>{icon}</span>
        <span style={{ fontFamily: RC, fontSize: 10, fontWeight: 700, color: SS.primary, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{label}</span>
      </div>
      <span style={{ fontFamily: RC, fontSize: 10, color: SS.gray }}>{count} found</span>
    </div>
  );
}

function DropRow({ children }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '8px 16px', cursor: 'pointer',
        background: hover ? SS.blueLight : 'transparent',
        transition: 'background 0.1s',
      }}
    >{children}</div>
  );
}

function DropThumb() {
  return <div style={{ width: 30, height: 30, flexShrink: 0, background: SS.bgGray, border: `1px solid ${SS.border}` }} />;
}

// ─── Header (with integrated search) ──────────────────────────────────────────
const MEGA_COLS = {
  Products: [
    { heading: 'Lifting', items: ['Round Slings', 'Web Slings', 'Chain Slings', 'Lifting Beams', 'Hooks & Hardware'] },
    { heading: 'Height Safety', items: ['Full-Body Harnesses', 'Lanyards', 'Retractable Lifelines', 'Rescue Kits', 'Anchor Points'] },
    { heading: 'Load Control', items: ['Ratchet Lashings', 'Cargo Nets', 'Corner Protectors', 'Dunnage Bags', 'Load Binders'] },
  ],
  Services: [
    { heading: 'Training', items: ['Lifting & Slinging', 'Height Safety', 'Confined Space', 'IRATA Rope Access'] },
    { heading: 'Inspection', items: ['Periodic Inspections', 'LOLER Compliance', 'Asset Management'] },
    { heading: 'Installation', items: ['Horizontal Lifelines', 'Anchor Systems', 'Safety Line Networks'] },
  ],
};

const QUICK_PRODUCTS = [
  { name: 'SupraPlus-X Roundsling', cat: 'Lifting', wll: 'WLL 1–10t', price: 'From 20 €', code: 'SP-X' },
  { name: 'MagnumPlus Roundsling', cat: 'Lifting', wll: 'WLL up to 100t', price: 'From 147 €', code: 'MP-100' },
  { name: 'X-Harness with Belt', cat: 'Height Safety', wll: '140kg', price: '130 €', code: 'XH-B' },
  { name: 'Gotcha CRD Ladder Kit', cat: 'Height Safety', wll: '140kg', price: '200 €', code: 'GCK' },
  { name: 'Ergo-Abs Lashing Strap', cat: 'Load Control', wll: 'Stf 500 daN', price: 'From 75 €', code: 'EA-50' },
  { name: 'Davit H-Base Kit', cat: 'Confined Spaces', wll: '250kg', price: 'From 875 €', code: 'DH-B' },
  { name: 'Saverline SRL Recovery', cat: 'Height Safety', wll: '140kg', price: 'From 450 €', code: 'SRL-R' },
  { name: 'Joker Hook', cat: 'Lifting', wll: 'WLL 6.7t', price: 'From 20 €', code: 'JH-67' },
];
const QUICK_ITEMS = [
  { name: 'SupraPlus 1000 1m', code: '2019001', wll: '1000 kg', color: 'Violet' },
  { name: 'SupraPlus 1000 2m', code: '2019002', wll: '1000 kg', color: 'Violet' },
  { name: 'MagnumPlus 10t 5m', code: '2021050', wll: '10000 kg', color: 'Purple' },
  { name: 'Ergo-Abs 5m 2500daN', code: '4010025', wll: '2500 daN', color: '—' },
];
const QUICK_CATS = [
  { name: 'Roundslings', parent: 'Lifting', count: 48 },
  { name: 'Webslings', parent: 'Lifting', count: 32 },
  { name: 'Height Safety', parent: 'Root', count: 124 },
  { name: 'Confined Space Systems', parent: 'Height Safety', count: 31 },
  { name: 'Load Control', parent: 'Root', count: 67 },
];
const QUICK_CMS = [
  { title: 'How to inspect your roundslings', type: 'Know-How', date: 'Mar 2024' },
  { title: 'LiftSuit — exoskeleton for safer lifting', type: 'News', date: 'Apr 2022' },
  { title: 'LOLER Regulations guide', type: 'Know-How', date: 'Jan 2024' },
  { title: 'SpanSet Training Academy', type: 'Services', date: '' },
];

function Header({ activeMega, setActiveMega }) {
  const [searchQ, setSearchQ] = React.useState('');
  const [focused, setFocused] = React.useState(false);
  const inputRef = React.useRef(null);

  // Only show dropdown when focused AND something typed
  const showDrop = focused && searchQ.trim().length >= 1;

  const results = React.useMemo(() => {
    if (!showDrop) return null;
    const q = searchQ.toLowerCase();
    return {
      products: QUICK_PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q)).slice(0, 4),
      items: QUICK_ITEMS.filter(i => i.name.toLowerCase().includes(q) || i.code.toLowerCase().includes(q)).slice(0, 2),
      categories: QUICK_CATS.filter(c => c.name.toLowerCase().includes(q) || c.parent.toLowerCase().includes(q)).slice(0, 3),
      cms: QUICK_CMS.filter(c => c.title.toLowerCase().includes(q) || c.type.toLowerCase().includes(q)).slice(0, 2),
    };
  }, [searchQ, showDrop]);

  const total = results ? Object.values(results).reduce((s, a) => s + a.length, 0) : 0;

  return (
    <div style={{ position: 'relative', zIndex: 100 }}>
      {/* ── Top blue bar: logo · centered search · region/account/cart ── */}
      <div style={{
        background: SS.primary, height: 72,
        display: 'flex', alignItems: 'center',
        padding: '0 90px', gap: 0,
      }}>
        {/* Logo */}
        <Logo />

        {/* ── Search bar — centered, fixed max width ── */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '0 40px' }}>
        <div style={{ width: '100%', maxWidth: 620, position: 'relative' }}>
          <div style={{
            display: 'flex', alignItems: 'center',
            background: focused ? SS.white : 'rgba(255,255,255,0.13)',
            border: focused ? `2px solid ${SS.white}` : '2px solid rgba(255,255,255,0.22)',
            height: 40, transition: 'background 0.2s, border-color 0.2s', overflow: 'hidden',
          }}>
            {/* Magnifier */}
            <div style={{ padding: '0 11px', display: 'flex', alignItems: 'center', flexShrink: 0 }}>
              <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
                <circle cx="8.5" cy="8.5" r="5.75" stroke={focused ? SS.primary : 'rgba(255,255,255,0.65)'} strokeWidth="1.8"/>
                <line x1="13" y1="13" x2="18" y2="18" stroke={focused ? SS.primary : 'rgba(255,255,255,0.65)'} strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </div>

            <input
              ref={inputRef}
              type="text"
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 180)}
              placeholder="Search products, items, categories…"
              style={{
                flex: 1, border: 'none', outline: 'none', background: 'transparent',
                fontFamily: RC, fontSize: 14,
                color: focused ? SS.text : 'rgba(255,255,255,0.85)',
              }}
            />

            {/* Clear — only when text entered */}
            {searchQ && (
              <button onClick={() => { setSearchQ(''); inputRef.current?.focus(); }} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: focused ? SS.gray : 'rgba(255,255,255,0.6)',
                fontSize: 16, padding: '0 8px', lineHeight: 1, flexShrink: 0,
              }}>×</button>
            )}

            <button style={{
              background: focused ? SS.primary : 'rgba(255,255,255,0.15)',
              border: 'none', cursor: 'pointer', height: 40, padding: '0 20px',
              fontFamily: RC, fontWeight: 700, fontSize: 13, color: SS.white,
              letterSpacing: '0.03em', flexShrink: 0, transition: 'background 0.2s',
            }}>Search</button>
          </div>

          {/* Dropdown — only when query ≥1 char */}
          {showDrop && total > 0 && (
            <div style={{
              position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 3,
              background: SS.white, zIndex: 999,
              boxShadow: '0 16px 48px rgba(0,0,0,0.18)',
              border: `1px solid ${SS.border}`,
              borderTop: `3px solid ${SS.primary}`,
            }}>
              {/* Summary */}
              <div style={{
                padding: '7px 16px', borderBottom: `1px solid ${SS.border}`,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                background: SS.bgGray,
              }}>
                <span style={{ fontFamily: RC, fontSize: 12, color: SS.gray }}>
                  <strong style={{ color: SS.text }}>{total}</strong> results for "<strong style={{ color: SS.text }}>{searchQ}</strong>"
                </span>
                <span style={{ fontFamily: RC, fontSize: 12, color: SS.primary, cursor: 'pointer', fontWeight: 700 }}>See all →</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                {/* Left: Products + Items */}
                <div style={{ borderRight: `1px solid ${SS.border}` }}>
                  {results.products.length > 0 && <>
                    <DropSwimlane label="Products" icon="📦" count={results.products.length} />
                    {results.products.map(p => (
                      <DropRow key={p.code}>
                        <DropThumb />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontFamily: RC, fontSize: 13, fontWeight: 700, color: SS.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</div>
                          <div style={{ fontFamily: RC, fontSize: 11, color: SS.gray }}>{p.cat} · <span style={{ color: SS.primary, fontWeight: 700 }}>{p.price}</span></div>
                        </div>
                        <span style={{ color: SS.primary, fontSize: 11, flexShrink: 0 }}>›</span>
                      </DropRow>
                    ))}
                  </>}
                  {results.items.length > 0 && <div style={{ borderTop: `1px solid ${SS.border}` }}>
                    <DropSwimlane label="Items / SKUs" icon="🔖" count={results.items.length} />
                    {results.items.map(i => (
                      <DropRow key={i.code}>
                        <DropThumb />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontFamily: RC, fontSize: 13, fontWeight: 700, color: SS.text }}>{i.name}</div>
                          <div style={{ fontFamily: RC, fontSize: 11, color: SS.gray }}>
                            <span style={{ fontFamily: 'monospace', background: SS.bgGray, padding: '1px 4px', marginRight: 4 }}>{i.code}</span>{i.wll}
                          </div>
                        </div>
                        <span style={{ color: SS.primary, fontSize: 11, flexShrink: 0 }}>›</span>
                      </DropRow>
                    ))}
                  </div>}
                </div>

                {/* Right: Categories + CMS */}
                <div>
                  {results.categories.length > 0 && <>
                    <DropSwimlane label="Categories" icon="🗂" count={results.categories.length} />
                    {results.categories.map(c => (
                      <DropRow key={c.name}>
                        <div style={{ width: 30, height: 30, background: SS.primary, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <span style={{ fontFamily: RC, fontSize: 7, color: SS.white, fontWeight: 700 }}>{c.parent.slice(0,3).toUpperCase()}</span>
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontFamily: RC, fontSize: 13, fontWeight: 700, color: SS.text }}>{c.name}</div>
                          <div style={{ fontFamily: RC, fontSize: 11, color: SS.gray }}>{c.parent} · {c.count} products</div>
                        </div>
                        <span style={{ color: SS.primary, fontSize: 11, flexShrink: 0 }}>›</span>
                      </DropRow>
                    ))}
                  </>}
                  {results.cms.length > 0 && <div style={{ borderTop: `1px solid ${SS.border}` }}>
                    <DropSwimlane label="Know-How & News" icon="📄" count={results.cms.length} />
                    {results.cms.map(c => (
                      <DropRow key={c.title}>
                        <div style={{ width: 30, height: 30, background: SS.bgGray, border: `1px solid ${SS.border}`, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>
                          {c.type === 'News' ? '📰' : c.type === 'Services' ? '🔧' : '📖'}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontFamily: RC, fontSize: 13, fontWeight: 700, color: SS.text, lineHeight: 1.3, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{c.title}</div>
                          <div style={{ fontFamily: RC, fontSize: 11, color: SS.gray }}>{c.type}{c.date ? ` · ${c.date}` : ''}</div>
                        </div>
                        <span style={{ color: SS.primary, fontSize: 11, flexShrink: 0 }}>›</span>
                      </DropRow>
                    ))}
                  </div>}
                </div>
              </div>

              {/* Footer links */}
              <div style={{ borderTop: `1px solid ${SS.border}`, padding: '8px 16px', display: 'flex', gap: 20 }}>
                {['Products', 'Items', 'Categories', 'Know-How'].map(t => (
                  <span key={t} style={{ fontFamily: RC, fontSize: 12, color: SS.primary, cursor: 'pointer', fontWeight: 600 }}>All {t} →</span>
                ))}
              </div>
            </div>
          )}

          {/* No results state */}
          {showDrop && total === 0 && (
            <div style={{
              position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 3,
              background: SS.white, border: `1px solid ${SS.border}`,
              borderTop: `3px solid ${SS.primary}`,
              boxShadow: '0 16px 48px rgba(0,0,0,0.18)',
              padding: '18px 16px', textAlign: 'center',
            }}>
              <span style={{ fontFamily: RC, fontSize: 14, color: SS.gray }}>No results for "<strong>{searchQ}</strong>"</span>
            </div>
          )}
        </div>
        </div>

        {/* Right: region + account + cart */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
            <div style={{ width: 22, height: 14, background: SS.grayMid, borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 7, color: SS.primary, fontWeight: 700 }}>UK</span>
            </div>
            <span style={{ fontFamily: RC, fontSize: 13, color: SS.white }}>EN ▾</span>
          </div>
          <span style={{ color: SS.white, fontSize: 16, cursor: 'pointer', opacity: 0.85 }}>👤</span>
          <span style={{ color: SS.white, fontSize: 16, cursor: 'pointer', opacity: 0.85 }}>🛒</span>
        </div>
      </div>

      {/* ── Secondary nav bar — thinner light grey strip under blue header ── */}
      <div style={{
        background: '#F2F2F2',
        borderBottom: `1px solid ${SS.border}`,
        height: 44,
        display: 'flex', alignItems: 'center',
        padding: '0 90px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {NAV_ITEMS.map(item => (
            <div key={item}
              onMouseEnter={() => MEGA_COLS[item] && setActiveMega(item)}
              onMouseLeave={() => setActiveMega(null)}
              style={{
                fontFamily: RC, fontSize: 14,
                color: activeMega === item ? SS.primary : SS.text,
                fontWeight: activeMega === item ? 700 : 500,
                padding: '0 16px', height: 44, display: 'flex', alignItems: 'center',
                cursor: 'pointer', whiteSpace: 'nowrap',
                borderBottom: activeMega === item ? `3px solid ${SS.primary}` : '3px solid transparent',
                boxSizing: 'border-box', transition: 'all 0.15s',
              }}
            >{item}</div>
          ))}
        </div>
      </div>

      {/* Mega menu */}
      {activeMega && MEGA_COLS[activeMega] && (
        <div
          onMouseEnter={() => setActiveMega(activeMega)}
          onMouseLeave={() => setActiveMega(null)}
          style={{
            position: 'absolute', left: 0, right: 0,
            background: SS.white, borderTop: `3px solid ${SS.primary}`,
            boxShadow: '0 8px 32px rgba(0,0,0,0.14)', zIndex: 200,
            padding: '32px 90px', display: 'flex', gap: 0,
          }}
        >
          {MEGA_COLS[activeMega].map((col, i) => (
            <div key={i} style={{ flex: 1, paddingRight: 40 }}>
              <div style={{ fontFamily: RC, fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: SS.primary, marginBottom: 14, borderBottom: `2px solid ${SS.primary}`, paddingBottom: 8 }}>{col.heading}</div>
              {col.items.map(item => (
                <div key={item} style={{ fontFamily: RC, fontSize: 15, color: SS.text, padding: '7px 0', cursor: 'pointer', borderBottom: `1px solid ${SS.border}` }}
                  onMouseEnter={e => e.currentTarget.style.color = SS.primary}
                  onMouseLeave={e => e.currentTarget.style.color = SS.text}
                >{item} <span style={{ float: 'right', opacity: 0.35, fontSize: 12 }}>›</span></div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────────
function Hero() {
  const [slide, setSlide] = React.useState(0);
  const slides = [
    { label: 'Height Safety', sub: 'Height, competence and trust.' },
    { label: 'Lifting', sub: 'Challenge, experience and security.' },
    { label: 'Load Control', sub: 'Power, performance and reliability.' },
  ];

  return (
    <div style={{ position: 'relative', height: 560, background: SS.primary, overflow: 'hidden' }}>
      {/* BG image placeholder */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `repeating-linear-gradient(135deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 20px)`,
      }} />
      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,75,115,0.7) 0%, rgba(0,75,115,0.5) 100%)',
      }} />

      {/* Hero image placeholder */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.2,
        background: '#1a3a4a',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontFamily: 'monospace', color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>hero photography — industrial safety scene</span>
      </div>

      {/* Centered content */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', gap: 0,
      }}>
        <h1 style={{
          fontFamily: RC, fontWeight: 700, fontSize: 48, color: SS.white,
          margin: '0 0 12px', lineHeight: 1.1, letterSpacing: '-0.01em',
        }}>Certified Safety</h1>
        <p style={{
          fontFamily: RC, fontSize: 16, color: 'rgba(255,255,255,0.85)',
          margin: '0 0 32px', maxWidth: 520, lineHeight: 1.6,
        }}>
          For over 50 years, SpanSet has worked with our customers, offering an innovative range of both products and services, backed by our Team's technical support and expertise.
        </p>
        <p style={{ fontFamily: RC, fontSize: 16, color: SS.white, margin: '0 0 20px', opacity: 0.8 }}>
          How can we help you today?
        </p>
        <div style={{ display: 'flex', gap: 12 }}>
          <button style={{
            fontFamily: RC, fontWeight: 500, fontSize: 16, color: SS.white,
            background: SS.primary, border: `1px solid ${SS.primary}`,
            padding: '10px 48px', cursor: 'pointer', letterSpacing: '0.02em',
          }}>Shop</button>
          <button style={{
            fontFamily: RC, fontWeight: 500, fontSize: 16, color: SS.white,
            background: 'transparent', border: `1px solid ${SS.white}`,
            padding: '10px 48px', cursor: 'pointer', letterSpacing: '0.02em',
          }}>Services</button>
        </div>

        {/* Dot nav */}
        <div style={{ display: 'flex', gap: 8, marginTop: 40 }}>
          {[0,1,2,3].map(i => (
            <div key={i} onClick={() => setSlide(i)} style={{
              width: slide === i ? 32 : 8, height: 8,
              background: slide === i ? SS.white : 'rgba(255,255,255,0.4)',
              borderRadius: 4, cursor: 'pointer', transition: 'all 0.3s',
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Category Section ──────────────────────────────────────────────────────────
const CATEGORIES = [
  { num: '01', label: 'Height Safety', sub: 'Height, competence and trust.', link: 'Show the products' },
  { num: '02', label: 'Lifting', sub: 'Challenge, experience and security.', link: 'Show the products' },
  { num: '03', label: 'Load Control', sub: 'Power, performance and reliability.', link: 'Show the products' },
  { num: '04', label: 'Safety Management', sub: 'Aspiration, knowledge and calm.', link: 'Show the services' },
];

function Categories() {
  return (
    <div style={{
      background: SS.bgGray, padding: '48px 90px',
      boxShadow: '0 4px 4px rgba(0,0,0,0.1)',
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1 }}>
        {CATEGORIES.map((cat) => (
          <CategoryCard key={cat.num} {...cat} />
        ))}
      </div>
    </div>
  );
}

function CategoryCard({ num, label, sub, link }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: SS.white, cursor: 'pointer',
        border: `1px solid ${SS.border}`,
        transition: 'box-shadow 0.15s',
        boxShadow: hover ? '0 4px 16px rgba(0,75,115,0.12)' : 'none',
      }}
    >
      {/* Image with badge */}
      <div style={{ position: 'relative', height: 200, background: SS.grayMid, overflow: 'hidden' }}>
        {/* Stripes placeholder */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `repeating-linear-gradient(45deg, #c0cdd6 0px, #c0cdd6 1px, #cdd8e0 1px, #cdd8e0 10px)`,
          opacity: 0.5,
        }} />
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(0,75,115,0.5)' }}>{label}</span>
        </div>
        {/* Number badge */}
        <div style={{
          position: 'absolute', top: 0, left: 0,
          background: SS.primary, color: SS.white,
          fontFamily: RC, fontWeight: 700, fontSize: 22,
          padding: '6px 14px', lineHeight: 1,
        }}>{num}</div>
      </div>
      {/* Text */}
      <div style={{ padding: '18px 20px 20px' }}>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 18, color: SS.primary, marginBottom: 6 }}>{label}</div>
        <div style={{ fontFamily: RC, fontSize: 14, color: SS.text, marginBottom: 12, lineHeight: 1.5 }}>{sub}</div>
        <div style={{ fontFamily: RC, fontSize: 14, color: SS.primary, cursor: 'pointer' }}>
          {link} <span style={{ fontSize: 12 }}>›</span>
        </div>
      </div>
    </div>
  );
}

// ─── Mission Statement ─────────────────────────────────────────────────────────
function Mission() {
  return (
    <div style={{
      background: SS.white, padding: '56px 90px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
      borderBottom: `1px solid ${SS.border}`,
    }}>
      <div style={{ flex: 1, maxWidth: 900 }}>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 14, color: SS.text, marginBottom: 20, letterSpacing: '0.05em' }}>
          Mission statement
        </div>
        <blockquote style={{
          fontFamily: RC, fontSize: 26, fontWeight: 500, fontStyle: 'italic',
          color: SS.black, lineHeight: 1.45, margin: '0 0 20px',
        }}>
          «Our mission is to be the preferred partner for the operator of lifting, load control and height safety products, systems and services» — that's what SpanSet stands for and that's the promise we have to keep.
        </blockquote>
        <div style={{ fontFamily: RC, fontSize: 14, color: SS.text }}>
          – David Ehnimb, owner of SpanSet Group
        </div>
      </div>
      {/* Certified Safety Badge */}
      <div style={{
        flexShrink: 0, marginLeft: 40,
        width: 100, height: 100,
        background: SS.primary, color: SS.white,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: 12,
      }}>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 11, lineHeight: 1.3, letterSpacing: '0.04em' }}>
          SpanSet<br/>Certified<br/>Safety
        </div>
      </div>
    </div>
  );
}

// ─── News Section ──────────────────────────────────────────────────────────────
const NEWS = [
  {
    date: 'April 2022',
    title: 'LiftSuit',
    headline: 'The ideal exoskeleton providing support — Anytime, Anywhere',
    body: 'The LiftSuit is a lightweight (< 0.9kg), textile exoskeleton that supports back and hip muscles when lifting objects from below hip level, or when working in a forward-leaning position. It is designed to reduce workload, muscle fatigue and exhaustion.',
  },
  {
    date: 'March 2022',
    title: 'SupraPlus-X',
    headline: 'Next-generation roundsling with reinforced rib construction',
    body: 'The ribbed structure woven into the outer sleeve makes SupraPlus even more resistant to wear. The ribs are made of a high-performance polyester that is markedly more cut- and wear-resistant than conventional synthetic fibres.',
  },
];

function NewsSection() {
  const [slide, setSlide] = React.useState(0);
  const item = NEWS[slide];

  return (
    <div style={{ background: SS.white, padding: '56px 90px' }}>
      <div style={{
        fontFamily: RC, fontWeight: 700, fontSize: 24, color: SS.primary,
        borderBottom: `3px solid ${SS.primary}`, paddingBottom: 8, marginBottom: 36,
        display: 'inline-block',
      }}>News</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
        {/* Left text */}
        <div style={{ position: 'relative' }}>
          <div style={{ fontFamily: RC, fontSize: 14, color: SS.gray, marginBottom: 4 }}>{item.date}</div>
          <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 20, color: SS.primary, marginBottom: 8 }}>{item.title}</div>
          <div style={{ fontFamily: RC, fontWeight: 500, fontSize: 22, color: SS.black, lineHeight: 1.3, marginBottom: 16 }}>{item.headline}</div>
          <div style={{ fontFamily: RC, fontSize: 14, color: SS.text, lineHeight: 1.65, marginBottom: 16 }}>{item.body}</div>
          <div style={{ fontFamily: RC, fontSize: 14, color: SS.primary, cursor: 'pointer' }}>More information ›</div>

          {/* Prev/next */}
          <div style={{ display: 'flex', gap: 8, marginTop: 32, alignItems: 'center' }}>
            <button onClick={() => setSlide(Math.max(0, slide-1))} style={{
              width: 30, height: 30, border: `1px solid ${SS.grayMid}`,
              background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: RC, fontSize: 16, color: SS.grayMid,
            }}>‹</button>
            {NEWS.map((_, i) => (
              <div key={i} onClick={() => setSlide(i)} style={{
                width: slide === i ? 24 : 8, height: 8,
                background: slide === i ? SS.primary : SS.grayMid,
                borderRadius: 4, cursor: 'pointer', transition: 'all 0.3s',
              }} />
            ))}
            <button onClick={() => setSlide(Math.min(NEWS.length-1, slide+1))} style={{
              width: 30, height: 30, border: `1px solid ${SS.grayMid}`,
              background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: RC, fontSize: 16, color: SS.grayMid,
            }}>›</button>
          </div>
        </div>

        {/* Right image */}
        <div style={{
          height: 340, background: SS.grayMid, position: 'relative', overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: `repeating-linear-gradient(45deg, #bec8d0 0px, #bec8d0 1px, #c8d4dc 1px, #c8d4dc 12px)`,
            opacity: 0.6,
          }} />
          <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(0,75,115,0.5)', position: 'relative' }}>news image</span>
        </div>
      </div>
    </div>
  );
}

// ─── Featured Products ──────────────────────────────────────────────────────────
const PRODUCTS_DATA = {
  'Featured Products': [
    { name: 'SupraPlus-X', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 1 – 10t', dim: '0.5 – 20 m', price: 'From 20 €' },
    { name: 'X-Harnesses with Belt', desc: '4 Point Full Body Harness with Positioning Belt and Mild Steel Buckles.', specs: ['4 anchor points', 'Size M/L – XL'], price: '130 €' },
    { name: 'Gotcha CRD Ladder', desc: 'Controlled Rated Descent Ladder Rescue Kit.', specs: ['50 – 200 m', 'Automatic descender'], price: '200 €' },
    { name: 'Ergo-Abs', desc: 'Two-piece 50 mm lashing strap, with ABS ratchet and ergonomic tightening.', wll: 'Stf 500 – 750 daN', dim: '0.5 – 20 m', price: 'From 75 €' },
    { name: 'Joker-Hooks', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 1 – 6 t', price: 'From 20 €' },
  ],
  'Height Safety': [
    { name: 'X-Harnesses with Belt', desc: '4 Point Full Body Harness with Positioning Belt and Mild Steel Buckles.', specs: ['4 anchor points', 'Size M/L – XL'], price: '130 €' },
    { name: 'Gotcha CRD Ladder', desc: 'Controlled Rated Descent Ladder Rescue Kit.', specs: ['50 – 200 m', 'Automatic descender'], price: '200 €' },
    { name: 'SP140 Lanyard', desc: 'Fall arrest lanyard with energy absorber for working at height.', specs: ['EN 354', 'EN 355'], price: 'From 45 €' },
  ],
  'Lifting': [
    { name: 'SupraPlus-X', desc: 'Durable and compact design lifting sling with protected label ensures reliable performance.', wll: 'WLL 1 – 10t', dim: '0.5 – 20 m', price: 'From 20 €' },
    { name: 'Joker-Hooks', desc: 'High quality hook for demanding lifting operations.', wll: 'WLL 1 – 6 t', price: 'From 20 €' },
    { name: 'MagnumPlus', desc: 'Highest-capacity roundsling for heavy industrial lifts.', wll: 'WLL up to 100t', price: 'From 147 €' },
  ],
  'Load Control': [
    { name: 'Ergo-Abs', desc: 'Two-piece 50 mm lashing strap, with ABS ratchet and ergonomic tightening.', wll: 'Stf 500 – 750 daN', dim: '0.5 – 20 m', price: 'From 75 €' },
    { name: 'Cargo Net', desc: 'Heavy-duty cargo net for securing loads during transport.', specs: ['2×3 m standard', 'Custom sizes'], price: 'From 55 €' },
  ],
};

function FeaturedProducts() {
  const [tab, setTab] = React.useState('Featured Products');
  const tabs = Object.keys(PRODUCTS_DATA);
  const products = PRODUCTS_DATA[tab];

  return (
    <div style={{ background: SS.white, borderTop: `1px solid ${SS.border}` }}>
      {/* Tab bar */}
      <div style={{
        display: 'flex', padding: '0 90px',
        borderBottom: `1px solid ${SS.border}`,
      }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            fontFamily: RC, fontSize: 16, fontWeight: tab === t ? 700 : 400,
            color: tab === t ? SS.primary : SS.gray,
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '18px 20px 14px',
            borderBottom: tab === t ? `3px solid ${SS.primary}` : '3px solid transparent',
            marginBottom: -1, transition: 'all 0.15s',
          }}>{t}</button>
        ))}
      </div>

      {/* Product grid */}
      <div style={{ padding: '36px 90px', display: 'flex', gap: 16, overflowX: 'auto' }}>
        {products.map(p => <ProductCard key={p.name} {...p} />)}
      </div>

      {/* Pagination dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, paddingBottom: 36 }}>
        {[0,1,2,3,4].map(i => (
          <div key={i} style={{
            width: i===0 ? 24 : 8, height: 8,
            background: i===0 ? SS.primary : SS.grayMid,
            borderRadius: 4,
          }} />
        ))}
      </div>
    </div>
  );
}

function ProductCard({ name, desc, wll, dim, specs, price }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: 220, flexShrink: 0, background: SS.white,
        boxShadow: hover ? '0 4px 16px rgba(0,75,115,0.14)' : '0 4px 4px rgba(0,0,0,0.1)',
        cursor: 'pointer', transition: 'box-shadow 0.15s',
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* Image placeholder */}
      <div style={{
        height: 200, background: SS.bgGray, position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: `repeating-linear-gradient(45deg, #e8edf0 0px, #e8edf0 1px, #edf1f4 1px, #edf1f4 10px)`,
          opacity: 0.7,
        }} />
        <span style={{ fontFamily: 'monospace', fontSize: 10, color: 'rgba(0,75,115,0.4)', position: 'relative', textAlign: 'center', padding: '0 8px' }}>{name}</span>
      </div>

      {/* Content */}
      <div style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 16, color: SS.primary, marginBottom: 6 }}>{name}</div>
        <div style={{ fontFamily: RC, fontSize: 13, color: SS.text, lineHeight: 1.5, marginBottom: 10, flex: 1 }}>{desc}</div>

        {/* Spec tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 10 }}>
          {wll && <span style={{ fontFamily: RC, fontSize: 11, color: SS.gray, background: SS.bgGray, padding: '2px 8px', border: `1px solid ${SS.border}` }}>{wll}</span>}
          {dim && <span style={{ fontFamily: RC, fontSize: 11, color: SS.gray, background: SS.bgGray, padding: '2px 8px', border: `1px solid ${SS.border}` }}>{dim}</span>}
          {specs && specs.map(s => <span key={s} style={{ fontFamily: RC, fontSize: 11, color: SS.gray, background: SS.bgGray, padding: '2px 8px', border: `1px solid ${SS.border}` }}>{s}</span>)}
        </div>

        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 15, color: SS.text }}>{price}</div>
      </div>
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <div>
      {/* Top teal section */}
      <div style={{ background: SS.primary, padding: '44px 90px 36px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40 }}>
          {/* Col 1 – brand */}
          <div>
            <Logo />
            <div style={{ marginTop: 16 }}>
              <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 14, color: SS.white, marginBottom: 4 }}>SpanSet</div>
              <div style={{ fontFamily: RC, fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
                Telford Way, Middlewich, Cheshire, CW10 0HX<br/>
                <span style={{ fontWeight: 700 }}>Tel:</span> +44 1606 737494<br/>
                <span style={{ fontWeight: 700 }}>Email:</span> customerservices@spanset.com
              </div>
            </div>
          </div>

          {/* Col 2 – Links */}
          <div>
            <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 14, color: SS.white, marginBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: 8 }}>Links</div>
            {['Download Center', 'Know-How', 'Company', 'Contact Form'].map(l => (
              <div key={l} style={{ fontFamily: RC, fontSize: 13, color: 'rgba(255,255,255,0.75)', padding: '4px 0', cursor: 'pointer' }}>{l}</div>
            ))}
          </div>

          {/* Col 3 – Services */}
          <div>
            <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 14, color: SS.white, marginBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: 8 }}>Services</div>
            {['Trainings', 'Inspection', 'Become a partner', 'B2B'].map(l => (
              <div key={l} style={{ fontFamily: RC, fontSize: 13, color: 'rgba(255,255,255,0.75)', padding: '4px 0', cursor: 'pointer' }}>{l}</div>
            ))}
          </div>

          {/* Col 4 – Social */}
          <div>
            <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 14, color: SS.white, marginBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: 8 }}>Follow our latest news</div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
              {['f', 'in', 'yt', 'wa'].map(icon => (
                <div key={icon} style={{
                  width: 34, height: 34, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', border: '1px solid rgba(255,255,255,0.25)',
                }}>
                  <span style={{ fontFamily: RC, fontWeight: 700, fontSize: 11, color: SS.white }}>{icon}</span>
                </div>
              ))}
            </div>
            <button style={{
              fontFamily: RC, fontWeight: 700, fontSize: 13, color: SS.white,
              background: 'transparent', border: `1px solid ${SS.grayMid}`,
              padding: '8px 20px', cursor: 'pointer', width: '100%', textAlign: 'left',
            }}>Help &amp; Contact  ›</button>
          </div>
        </div>
      </div>

      {/* Bottom dark bar */}
      <div style={{
        background: SS.dark, padding: '12px 90px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 22, height: 14, background: SS.grayMid, borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 8, color: SS.primary, fontWeight: 700 }}>UK</span>
            </div>
            <span style={{ fontFamily: RC, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>EN</span>
          </div>
          <span style={{ fontFamily: RC, fontSize: 13, color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}>(change country)</span>
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {['Data Protection', 'Imprint', 'Terms & Conditions'].map(l => (
            <span key={l} style={{ fontFamily: RC, fontSize: 12, color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}>{l}</span>
          ))}
        </div>
        <span style={{ fontFamily: RC, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>© 2024. SpanSet. All rights reserved.</span>
      </div>
    </div>
  );
}

// ─── Product Detail Page ───────────────────────────────────────────────────────
function ProductDetail() {
  const [tab, setTab] = React.useState('Overview');
  const [selectedL, setSelectedL] = React.useState('1 m');
  const [selectedWLL, setSelectedWLL] = React.useState('1 t');
  const [qty, setQty] = React.useState(1);

  const tabs = ['Overview', 'Technical Information', 'Variants', 'Downloads', 'Product Guide'];
  const lengths = ['0.5 m', '1 m', '1.5 m', '2 m', '3 m', '5 m', '6 m'];
  const wlls = ['1 t', '1.5 t', '2 t', '3 t', '4 t', '5 t'];

  return (
    <div style={{ background: SS.white }}>
      {/* Breadcrumb */}
      <div style={{ padding: '14px 90px', borderBottom: `1px solid ${SS.border}` }}>
        <span style={{ fontFamily: RC, fontSize: 13, color: SS.gray }}>
          Home /  Lifting  /  Round Slings  /  Medium Duty Round Sling / SupraPlus-X
        </span>
      </div>

      {/* Main layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 380px', padding: '40px 90px', gap: 48 }}>
        {/* Left: image gallery */}
        <div>
          <div style={{
            height: 420, background: SS.bgGray, position: 'relative',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: `repeating-linear-gradient(45deg, #e0e8ed 0px, #e0e8ed 1px, #eaeff3 1px, #eaeff3 14px)`,
              opacity: 0.6,
            }} />
            <span style={{ fontFamily: 'monospace', fontSize: 12, color: 'rgba(0,75,115,0.5)', position: 'relative' }}>product photography<br/>SupraPlus-X</span>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            {[1,2,3,4,5].map(i => (
              <div key={i} style={{
                width: 76, height: 76, background: i===1 ? SS.border : SS.bgGray,
                border: i===1 ? `2px solid ${SS.primary}` : '1px solid transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
              }}>
                <span style={{ fontFamily: 'monospace', fontSize: 9, color: SS.gray }}>{i}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Middle: product info */}
        <div>
          <h1 style={{ fontFamily: RC, fontWeight: 700, fontSize: 28, color: SS.primary, margin: '0 0 4px', lineHeight: 1.1 }}>SupraPlus-X</h1>
          <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 16, color: SS.text, marginBottom: 6 }}>
            SupraPlus-X, Roundsling, PES
          </div>
          <div style={{ fontFamily: RC, fontSize: 13, color: SS.gray, marginBottom: 20 }}>Item Number: 2019189</div>

          <ul style={{ fontFamily: RC, fontSize: 14, color: SS.text, lineHeight: 1.8, paddingLeft: 18, margin: '0 0 24px' }}>
            {[
              'Compact design by reducing tube width',
              'High-performance fibre doubled in rib reinforcement',
              'Textile wire reinforcement in the hose cover',
              'Raised weave of the load capacity indication',
              'Unique label — tear-resistant and protected',
            ].map(f => <li key={f}>{f}</li>)}
          </ul>
        </div>

        {/* Right: configurator + buy */}
        <div style={{ background: SS.lightBg, padding: '28px 24px' }}>
          {/* Dimension selector */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 15, color: SS.text, marginBottom: 10 }}>Dimension L1</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {lengths.map(l => (
                <button key={l} onClick={() => setSelectedL(l)} style={{
                  fontFamily: RC, fontSize: 13, color: selectedL === l ? SS.white : SS.text,
                  background: selectedL === l ? SS.primary : SS.white,
                  border: `1px solid ${selectedL === l ? SS.primary : SS.border}`,
                  padding: '5px 10px', cursor: 'pointer', transition: 'all 0.1s',
                }}>{l}</button>
              ))}
            </div>
          </div>

          {/* WLL selector */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 15, color: SS.text, marginBottom: 10 }}>WLL Kg</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {wlls.map(w => (
                <button key={w} onClick={() => setSelectedWLL(w)} style={{
                  fontFamily: RC, fontSize: 13, color: selectedWLL === w ? SS.white : SS.text,
                  background: selectedWLL === w ? SS.primary : SS.white,
                  border: `1px solid ${selectedWLL === w ? SS.primary : SS.border}`,
                  padding: '5px 10px', cursor: 'pointer', transition: 'all 0.1s',
                }}>{w}</button>
              ))}
            </div>
          </div>

          {/* Price + stock */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 16, color: SS.primary, marginBottom: 4 }}>GBP 14.89 VAT not included</div>
            <div style={{ fontFamily: RC, fontSize: 13, color: SS.text }}>In stock. Available within 3 to 5 Days</div>
          </div>

          {/* Quantity */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <span style={{ fontFamily: RC, fontWeight: 700, fontSize: 15, color: SS.primary }}>Quantity</span>
            <div style={{ flex: 1, display: 'flex', border: `1px solid ${SS.border}`, background: SS.white }}>
              <button onClick={() => setQty(Math.max(1, qty-1))} style={{ padding: '6px 12px', border: 'none', background: 'none', cursor: 'pointer', fontFamily: RC, fontSize: 16 }}>−</button>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: RC, fontWeight: 700, fontSize: 16 }}>{qty}</div>
              <button onClick={() => setQty(qty+1)} style={{ padding: '6px 12px', border: 'none', background: 'none', cursor: 'pointer', fontFamily: RC, fontSize: 16 }}>+</button>
            </div>
          </div>

          {/* Buy */}
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{
              flex: 1, fontFamily: RC, fontWeight: 700, fontSize: 16, color: SS.white,
              background: SS.primary, border: `1px solid ${SS.primary}`,
              padding: '10px 0', cursor: 'pointer',
            }}>Buy</button>
            <button style={{
              width: 42, fontFamily: RC, fontSize: 18, background: SS.white,
              border: `1px solid ${SS.grayMid}`, cursor: 'pointer',
            }}>♡</button>
          </div>
        </div>
      </div>

      {/* ── Product advantages — prominent strip between top and tabs ── */}
      <div style={{ background: SS.primary, padding: '48px 90px', color: SS.white }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontFamily: RC, fontSize: 12, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: 8 }}>Product advantages</div>
          <h2 style={{ fontFamily: RC, fontSize: 32, fontWeight: 700, color: SS.white, lineHeight: 1.2, maxWidth: 720 }}>
            Engineered to outlast — six features that set the SupraPlus-X apart from a standard roundsling.
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, borderTop: '1px solid rgba(255,255,255,0.18)' }}>
          {[
            {
              icon: '🛡',
              title: 'Protective sleeve label',
              text: 'The identification label is housed inside a sewn-in protective sleeve, keeping critical traceability data legible after years of heavy industrial use — even in dusty, abrasive or chemically aggressive environments.',
            },
            {
              icon: '💪',
              title: '50% increased tear resistance',
              text: 'Reinforced rib construction and a denser weave deliver 50% greater resistance to cuts, abrasion and tear propagation versus a conventional polyester roundsling, extending service life on rough loads and edges.',
            },
            {
              icon: '👁',
              title: 'Woven load capacity indicator',
              text: 'A coloured fibre is woven directly into the outer cover. Once visible, it signals the sling has reached its inspection threshold — giving operators an unmistakable visual cue without dismantling or specialist tooling.',
            },
            {
              icon: '📏',
              title: 'Slim profile, reduced width',
              text: 'A 30% slimmer profile makes contact with smaller crane hooks and shackles without compression. The roundsling sits flush, conforms to the load with virtually no creasing, and delivers full WLL across all rigging configurations.',
            },
            {
              icon: '📡',
              title: 'RFID-ready (optional)',
              text: 'An optional embedded RFID chip stores serial number, manufacture date and inspection history. Pair with the SpanSet asset management app for instant LOLER-compliant audit trails and automated re-certification scheduling.',
            },
            {
              icon: '✅',
              title: 'EN 1492-2 certified',
              text: 'Manufactured to the European standard for textile slings with a 7:1 safety factor. Each sling ships with a unique declaration of conformity, batch traceability and full third-party-witnessed test documentation.',
            },
          ].map((a, i) => (
            <div key={a.title} style={{
              padding: '28px 28px 28px 0',
              borderRight: (i % 3 !== 2) ? '1px solid rgba(255,255,255,0.18)' : 'none',
              borderBottom: (i < 3) ? '1px solid rgba(255,255,255,0.18)' : 'none',
              paddingLeft: (i % 3 !== 0) ? 28 : 0,
              paddingTop: (i >= 3) ? 28 : 28,
            }}>
              <div style={{
                width: 44, height: 44, background: 'rgba(255,255,255,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, marginBottom: 16,
              }}>{a.icon}</div>
              <div style={{ fontFamily: RC, fontSize: 18, fontWeight: 700, color: SS.white, marginBottom: 8 }}>{a.title}</div>
              <p style={{ fontFamily: RC, fontSize: 14, color: 'rgba(255,255,255,0.82)', lineHeight: 1.65 }}>{a.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderTop: `1px solid ${SS.border}`, padding: '0 90px' }}>
        <div style={{ display: 'flex' }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              fontFamily: RC, fontSize: 15, fontWeight: tab === t ? 700 : 400,
              color: tab === t ? SS.primary : SS.gray,
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '16px 20px 12px',
              borderBottom: tab === t ? `3px solid ${SS.primary}` : '3px solid transparent',
              marginBottom: -1,
            }}>{t}</button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div style={{ padding: '36px 90px', minHeight: 200 }}>
        {tab === 'Overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
            <div>
              <p style={{ fontFamily: RC, fontSize: 15, color: SS.text, lineHeight: 1.8, marginBottom: 20 }}>
                Whether it's a straight pull, single lift or choke: The very compact SupraPlus round sling adapts to the load with virtually no creasing. The round sling is particularly slim and finds sufficient contact area even in smaller crane hooks, without being compressed.
              </p>
              <p style={{ fontFamily: RC, fontSize: 15, color: SS.text, lineHeight: 1.8 }}>
                The reinforced rib construction and reduced width of the sling make the SupraPlus the SupraPlusX. The ribbed structure woven into the outer sleeve makes SupraPlus even more resistant to wear.
              </p>
            </div>
            <div style={{ height: 300, background: SS.bgGray, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: 0, background: `repeating-linear-gradient(45deg, #e0e8ed 0px, #e0e8ed 1px, #eaeff3 1px, #eaeff3 14px)`, opacity: 0.6 }} />
              <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(0,75,115,0.4)', position: 'relative' }}>application photography</span>
            </div>
          </div>
        )}
        {tab === 'Technical Information' && (
          <div>
            <h3 style={{ fontFamily: RC, fontSize: 24, color: SS.primary, marginBottom: 20, fontWeight: 400 }}>Technical Information</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              {[
                ['Safety Factor', '7:1'],
                ['Temperature Range', '-40°C to +50°C'],
                ['Tubing Type', 'Ridges'],
                ['Norms', 'EN 1492-2: 2000'],
                ['Label Protection', 'Yes'],
                ['Dimension L1 max', '30 m'],
                ['Main Material', 'Polyester'],
                ['Packaging Unit (PU)', 'pcs'],
              ].map(([k, v], i) => (
                <tr key={k} style={{ background: i % 2 === 0 ? SS.bgGray : SS.white }}>
                  <td style={{ fontFamily: RC, fontWeight: 700, fontSize: 14, color: SS.text, padding: '12px 16px', width: '40%' }}>{k}</td>
                  <td style={{ fontFamily: RC, fontSize: 14, color: SS.text, padding: '12px 16px' }}>{v}</td>
                </tr>
              ))}
            </table>
          </div>
        )}
        {tab === 'Downloads' && (
          <div>
            <h3 style={{ fontFamily: RC, fontSize: 24, color: SS.primary, marginBottom: 8, fontWeight: 400 }}>Downloads</h3>
            <div style={{ borderBottom: `1px solid #e1d2d2`, marginBottom: 24 }} />
            <div style={{ display: 'flex', gap: 24 }}>
              {['Data Sheet\nPDF File', 'Certificate\nPDF File', 'Instruction Manual\nPDF File'].map(d => (
                <div key={d} style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                  padding: 16, border: `1px solid ${SS.border}`, cursor: 'pointer', width: 140,
                }}>
                  <div style={{ width: 48, height: 60, background: SS.primary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: SS.white, fontSize: 20 }}>⬇</span>
                  </div>
                  <span style={{ fontFamily: RC, fontSize: 13, color: SS.text, textAlign: 'center', whiteSpace: 'pre-line' }}>{d}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab === 'Variants' && (
          <div>
            <h3 style={{ fontFamily: RC, fontSize: 24, color: SS.primary, marginBottom: 20, fontWeight: 400 }}>Variants</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, fontFamily: RC }}>
              <thead>
                <tr style={{ background: SS.bgGray }}>
                  {['Color', 'Item Name', 'Effective Length', 'WLL', 'Weight/m', 'Weight Net'].map(h => (
                    <th key={h} style={{ padding: '10px 12px', fontWeight: 700, color: SS.text, textAlign: 'left', border: `1px solid ${SS.border}` }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Violet', 'SupraPlus 1000 1m', '1 m', '1,000 kg', '0.05 kg', '0.05 kg'],
                  ['Violet', 'SupraPlus 1000 2m', '2 m', '1,000 kg', '0.05 kg', '0.10 kg'],
                  ['Green', 'SupraPlus 2000 1m', '1 m', '2,000 kg', '0.08 kg', '0.08 kg'],
                  ['Green', 'SupraPlus 2000 3m', '3 m', '2,000 kg', '0.08 kg', '0.24 kg'],
                  ['Yellow', 'SupraPlus 3200 2m', '2 m', '3,200 kg', '0.12 kg', '0.24 kg'],
                  ['Grey', 'SupraPlus 4000 4m', '4 m', '4,000 kg', '0.18 kg', '0.72 kg'],
                  ['Red', 'SupraPlus 5000 5m', '5 m', '5,000 kg', '0.22 kg', '1.10 kg'],
                  ['Brown', 'SupraPlus 8000 4m', '4 m', '8,000 kg', '0.30 kg', '1.20 kg'],
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? SS.white : SS.bgGray }}>
                    {row.map((cell, j) => (
                      <td key={j} style={{ padding: '10px 12px', color: SS.text, border: `1px solid ${SS.border}` }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {tab === 'Product Guide' && (
          <div>
            <h3 style={{ fontFamily: RC, fontSize: 24, color: SS.primary, marginBottom: 20, fontWeight: 400 }}>Product Guide</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 32 }}>
              <div>
                <h4 style={{ fontFamily: RC, fontSize: 16, fontWeight: 700, color: SS.text, marginBottom: 10 }}>How to choose the right roundsling</h4>
                <p style={{ fontFamily: RC, fontSize: 14, color: SS.text, lineHeight: 1.7, marginBottom: 12 }}>
                  Roundslings are colour-coded by working load limit. Always size your sling to the heaviest expected load and the lifting configuration (straight, choked, basket).
                </p>
                <ul style={{ fontFamily: RC, fontSize: 14, color: SS.text, lineHeight: 1.8, paddingLeft: 18 }}>
                  <li>Match colour to load (Violet = 1t, Green = 2t, Yellow = 3t…)</li>
                  <li>Inspect for cuts, abrasion, or chemical damage before each use</li>
                  <li>Avoid sharp edges — use corner protectors</li>
                  <li>Replace label is unreadable</li>
                </ul>
              </div>
              <div style={{
                height: 240, background: '#e8edf2', position: 'relative', overflow: 'hidden',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg, #dde5ec 0px, #dde5ec 1px, #e8edf2 1px, #e8edf2 20px)', opacity: 0.5 }} />
                <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(0,75,115,0.4)', position: 'relative' }}>colour-code reference chart</span>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
              {[
                { step: '01', title: 'Identify load weight', desc: 'Calculate total weight including rigging hardware and apply a safety margin.' },
                { step: '02', title: 'Select sling configuration', desc: 'Straight, basket, or choke — each affects effective WLL.' },
                { step: '03', title: 'Inspect before each use', desc: 'Check label, stitching, and outer cover for damage.' },
              ].map(s => (
                <div key={s.step} style={{ borderTop: `2px solid ${SS.primary}`, paddingTop: 14 }}>
                  <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 12, color: SS.primary, letterSpacing: '0.1em', marginBottom: 6 }}>{s.step}</div>
                  <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 16, color: SS.text, marginBottom: 6 }}>{s.title}</div>
                  <p style={{ fontFamily: RC, fontSize: 13, color: SS.gray, lineHeight: 1.6 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Related products — separate section below tabs */}
      <div style={{ background: SS.bgGray, borderTop: `1px solid ${SS.border}`, padding: '40px 90px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
          <h3 style={{ fontFamily: RC, fontSize: 24, color: SS.text, fontWeight: 700 }}>Related products</h3>
          <span style={{ fontFamily: RC, fontSize: 14, color: SS.primary, cursor: 'pointer', fontWeight: 700 }}>View all roundslings →</span>
        </div>
        <div style={{ display: 'flex', gap: 20 }}>
          {['LiftFix RS', 'Magnum', 'MagnumForce', 'Twintex', 'Spectre'].map(name => (
            <ProductCard key={name} name={name} desc="Designed for securing persons and is suitable for mounting on concrete, steel and wood." price="From 20 €" />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Page compositions ─────────────────────────────────────────────────────────
function HomePage() {
  const [mega, setMega] = React.useState(null);
  return (
    <div style={{ fontFamily: RC }}>
      <Header activeMega={mega} setActiveMega={setMega} />
      <Hero />
      <Categories />
      <Mission />
      <NewsSection />
      <FeaturedProducts />
      <Footer />
    </div>
  );
}

function ProductPage() {
  const [mega, setMega] = React.useState(null);
  return (
    <div style={{ fontFamily: RC }}>
      <Header activeMega={mega} setActiveMega={setMega} />
      <ProductDetail />
      <Footer />
    </div>
  );
}

Object.assign(window, {
  HomePage, ProductPage, SS, RC,
});
