
// ─── SpanSet Search UX (relies on SS, RC, Logo from spanset-components.jsx) ───

// ─── Mock search data ──────────────────────────────────────────────────────────
const SEARCH_DATA = {
  products: [
    { name: 'SupraPlus-X Roundsling', cat: 'Lifting', wll: 'WLL 1–10t', price: 'From 20 €', code: 'SP-X' },
    { name: 'MagnumPlus Roundsling', cat: 'Lifting', wll: 'WLL up to 100t', price: 'From 147 €', code: 'MP-100' },
    { name: 'X-Harness with Belt', cat: 'Height Safety', wll: '140kg', price: '130 €', code: 'XH-B' },
    { name: 'Gotcha CRD Ladder Kit', cat: 'Height Safety', wll: '140kg', price: '200 €', code: 'GCK' },
    { name: 'Ergo-Abs Lashing Strap', cat: 'Load Control', wll: 'Stf 500 daN', price: 'From 75 €', code: 'EA-50' },
    { name: 'Davit H-Base Kit', cat: 'Confined Spaces', wll: '250kg', price: 'From 875 €', code: 'DH-B' },
    { name: 'Saverline SRL Recovery', cat: 'Height Safety', wll: '140kg', price: 'From 450 €', code: 'SRL-R' },
    { name: 'Joker Hook', cat: 'Lifting', wll: 'WLL 6.7t', price: 'From 20 €', code: 'JH-67' },
    { name: 'Web Sling Grade 10', cat: 'Lifting', wll: 'WLL 1–50t', price: 'From 35 €', code: 'WS-G10' },
    { name: 'SP140 Fall Arrest Lanyard', cat: 'Height Safety', wll: '140kg', price: 'From 45 €', code: 'SP140' },
  ],
  items: [
    { name: 'SupraPlus 1000 1m', code: '2019001', wll: '1000 kg', color: 'Violet' },
    { name: 'SupraPlus 1000 2m', code: '2019002', wll: '1000 kg', color: 'Violet' },
    { name: 'SupraPlus 2000 3m', code: '2019012', wll: '2000 kg', color: 'Green' },
    { name: 'MagnumPlus 10t 5m', code: '2021050', wll: '10000 kg', color: 'Purple' },
    { name: 'Ergo-Abs 5m 2500daN', code: '4010025', wll: '2500 daN', color: '—' },
  ],
  categories: [
    { name: 'Roundslings', parent: 'Lifting', count: 48 },
    { name: 'Webslings', parent: 'Lifting', count: 32 },
    { name: 'Height Safety', parent: 'Root', count: 124 },
    { name: 'Confined Space Systems', parent: 'Height Safety', count: 31 },
    { name: 'Load Control', parent: 'Root', count: 67 },
  ],
  cms: [
    { title: 'How to inspect your roundslings', type: 'Know-How', date: 'Mar 2024' },
    { title: 'LiftSuit — exoskeleton for safer lifting', type: 'News', date: 'Apr 2022' },
    { title: 'LOLER Regulations guide', type: 'Know-How', date: 'Jan 2024' },
    { title: 'SpanSet Training Academy', type: 'Services', date: '' },
  ],
};

function filterData(q) {
  if (!q || q.length < 2) return null;
  const lq = q.toLowerCase();
  return {
    products: SEARCH_DATA.products.filter(p => p.name.toLowerCase().includes(lq) || p.cat.toLowerCase().includes(lq)).slice(0, 4),
    items: SEARCH_DATA.items.filter(i => i.name.toLowerCase().includes(lq) || i.code.toLowerCase().includes(lq)).slice(0, 3),
    categories: SEARCH_DATA.categories.filter(c => c.name.toLowerCase().includes(lq) || c.parent.toLowerCase().includes(lq)).slice(0, 3),
    cms: SEARCH_DATA.cms.filter(c => c.title.toLowerCase().includes(lq) || c.type.toLowerCase().includes(lq)).slice(0, 3),
  };
}

// ─── Search Bar (standalone, embeddable) ──────────────────────────────────────
function SearchBar({ value, onChange, onFocus, onBlur, onSubmit, size = 'large', placeholder }) {
  const isLarge = size === 'large';
  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit && onSubmit(value); }} style={{ position: 'relative', width: '100%' }}>
      <div style={{
        display: 'flex', alignItems: 'center',
        background: SS.white,
        border: isLarge ? `2px solid ${SS.primary}` : `1.5px solid rgba(255,255,255,0.4)`,
        borderRadius: 2,
        height: isLarge ? 52 : 40,
        overflow: 'hidden',
        boxShadow: isLarge ? '0 2px 16px rgba(0,75,115,0.12)' : 'none',
        transition: 'box-shadow 0.2s',
      }}>
        <svg style={{ marginLeft: isLarge ? 16 : 12, flexShrink: 0 }} width={isLarge ? 20 : 16} height={isLarge ? 20 : 16} viewBox="0 0 20 20" fill="none">
          <circle cx="8.5" cy="8.5" r="5.75" stroke={SS.primary} strokeWidth="1.75"/>
          <line x1="13" y1="13" x2="18" y2="18" stroke={SS.primary} strokeWidth="1.75" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          placeholder={placeholder || 'Search products, items, categories…'}
          style={{
            flex: 1, border: 'none', outline: 'none', background: 'transparent',
            fontFamily: RC, fontSize: isLarge ? 16 : 14, color: SS.text,
            padding: isLarge ? '0 16px' : '0 12px',
          }}
        />
        {value && (
          <button type="button" onClick={() => onChange('')} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: '0 8px',
            color: SS.gray, fontSize: 16, lineHeight: 1,
          }}>×</button>
        )}
        <button type="submit" style={{
          background: SS.primary, border: 'none', cursor: 'pointer',
          height: '100%', padding: isLarge ? '0 24px' : '0 16px',
          fontFamily: RC, fontWeight: 700, fontSize: isLarge ? 15 : 13,
          color: SS.white, letterSpacing: '0.03em', transition: 'background 0.15s',
          flexShrink: 0,
        }}>Search</button>
      </div>
    </form>
  );
}

// ─── Search Dropdown ───────────────────────────────────────────────────────────
function SearchDropdown({ results, query, onClose }) {
  if (!results) return null;
  const total = results.products.length + results.items.length + results.categories.length + results.cms.length;
  if (total === 0) {
    return (
      <div style={dropdownStyle}>
        <div style={{ padding: '24px 24px', fontFamily: RC, fontSize: 14, color: SS.gray, textAlign: 'center' }}>
          No results for "<strong>{query}</strong>" — try a different term
        </div>
      </div>
    );
  }

  return (
    <div style={dropdownStyle}>
      {/* Quick links */}
      <div style={{ padding: '10px 20px 8px', borderBottom: `1px solid ${SS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: RC, fontSize: 12, color: SS.gray }}>
          Showing results for <strong style={{ color: SS.text }}>"{query}"</strong>
        </span>
        <span style={{ fontFamily: RC, fontSize: 12, color: SS.primary, cursor: 'pointer', fontWeight: 700 }}>
          See all {total}+ results →
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
        {/* LEFT column: Products + Items */}
        <div style={{ borderRight: `1px solid ${SS.border}` }}>
          {/* Products */}
          {results.products.length > 0 && (
            <div>
              <SwimlaneHeader icon="📦" label="Products" count={results.products.length} />
              {results.products.map(p => (
                <div key={p.code} style={resultRowStyle} onMouseEnter={e => e.currentTarget.style.background = SS.blueLight} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <div style={{ width: 36, height: 36, background: SS.bgGray, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${SS.border}` }}>
                    <span style={{ fontSize: 8, fontFamily: 'monospace', color: SS.gray, textAlign: 'center' }}>img</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: RC, fontSize: 14, fontWeight: 700, color: SS.text }}>{p.name}</div>
                    <div style={{ fontFamily: RC, fontSize: 12, color: SS.gray }}>{p.cat} · {p.wll} · <span style={{ color: SS.primary, fontWeight: 700 }}>{p.price}</span></div>
                  </div>
                  <span style={{ fontFamily: RC, fontSize: 11, color: SS.primary }}>›</span>
                </div>
              ))}
            </div>
          )}

          {/* Items */}
          {results.items.length > 0 && (
            <div style={{ borderTop: `1px solid ${SS.border}` }}>
              <SwimlaneHeader icon="🔖" label="Items / SKUs" count={results.items.length} />
              {results.items.map(i => (
                <div key={i.code} style={resultRowStyle} onMouseEnter={e => e.currentTarget.style.background = SS.blueLight} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <div style={{ width: 36, height: 36, background: SS.bgGray, flexShrink: 0, border: `1px solid ${SS.border}` }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: RC, fontSize: 14, fontWeight: 700, color: SS.text }}>{i.name}</div>
                    <div style={{ fontFamily: RC, fontSize: 12, color: SS.gray }}>
                      <span style={{ fontFamily: 'monospace', background: SS.bgGray, padding: '1px 5px', marginRight: 4 }}>{i.code}</span>
                      {i.wll} · {i.color}
                    </div>
                  </div>
                  <span style={{ fontFamily: RC, fontSize: 11, color: SS.primary }}>›</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT column: Categories + CMS */}
        <div>
          {/* Categories */}
          {results.categories.length > 0 && (
            <div>
              <SwimlaneHeader icon="🗂" label="Categories" count={results.categories.length} />
              {results.categories.map(c => (
                <div key={c.name} style={resultRowStyle} onMouseEnter={e => e.currentTarget.style.background = SS.blueLight} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <div style={{
                    width: 36, height: 36, flexShrink: 0,
                    background: SS.primary, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <span style={{ fontFamily: RC, fontSize: 9, color: SS.white, textAlign: 'center', letterSpacing: '0.03em' }}>{c.parent.slice(0,3).toUpperCase()}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: RC, fontSize: 14, fontWeight: 700, color: SS.text }}>{c.name}</div>
                    <div style={{ fontFamily: RC, fontSize: 12, color: SS.gray }}>{c.parent} · {c.count} products</div>
                  </div>
                  <span style={{ fontFamily: RC, fontSize: 11, color: SS.primary }}>›</span>
                </div>
              ))}
            </div>
          )}

          {/* CMS */}
          {results.cms.length > 0 && (
            <div style={{ borderTop: `1px solid ${SS.border}` }}>
              <SwimlaneHeader icon="📄" label="Know-How & News" count={results.cms.length} />
              {results.cms.map(c => (
                <div key={c.title} style={resultRowStyle} onMouseEnter={e => e.currentTarget.style.background = SS.blueLight} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <div style={{
                    width: 36, height: 36, flexShrink: 0,
                    background: SS.bgGray, border: `1px solid ${SS.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <span style={{ fontSize: 16 }}>{c.type === 'News' ? '📰' : c.type === 'Services' ? '🔧' : '📖'}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: RC, fontSize: 14, fontWeight: 700, color: SS.text, lineHeight: 1.3 }}>{c.title}</div>
                    <div style={{ fontFamily: RC, fontSize: 12, color: SS.gray }}>{c.type}{c.date ? ` · ${c.date}` : ''}</div>
                  </div>
                  <span style={{ fontFamily: RC, fontSize: 11, color: SS.primary }}>›</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={{ borderTop: `1px solid ${SS.border}`, padding: '10px 20px', display: 'flex', gap: 20 }}>
        {['Products', 'Items', 'Categories', 'Know-How & News'].map(t => (
          <span key={t} style={{ fontFamily: RC, fontSize: 13, color: SS.primary, cursor: 'pointer', fontWeight: 500 }}>
            All {t} →
          </span>
        ))}
      </div>
    </div>
  );
}

const dropdownStyle = {
  position: 'absolute', top: '100%', left: 0, right: 0,
  background: SS.white, zIndex: 999,
  boxShadow: '0 12px 48px rgba(0,0,0,0.16)',
  border: `1px solid ${SS.border}`,
  borderTop: `3px solid ${SS.primary}`,
};

const resultRowStyle = {
  display: 'flex', alignItems: 'center', gap: 12,
  padding: '10px 20px', cursor: 'pointer', transition: 'background 0.1s',
};

function SwimlaneHeader({ icon, label, count }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '8px 20px 6px',
      background: SS.bgGray, borderBottom: `1px solid ${SS.border}`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ fontSize: 13 }}>{icon}</span>
        <span style={{ fontFamily: RC, fontSize: 11, fontWeight: 700, color: SS.primary, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{label}</span>
      </div>
      <span style={{ fontFamily: RC, fontSize: 11, color: SS.gray }}>{count} found</span>
    </div>
  );
}

// ─── Header Option A: Search bar below nav (always visible) ───────────────────
const NAV_ITEMS_S = ['Products', 'Services', 'Trainings', 'Know-How', 'News', 'Company'];

function HeaderWithSearch({ activeMega, setActiveMega, searchQuery, setSearchQuery, showDropdown, setShowDropdown, onSearchSubmit }) {
  const results = filterData(searchQuery);

  return (
    <div style={{ position: 'relative', zIndex: 100 }}>
      {/* Top nav bar */}
      <div style={{
        background: SS.primary, height: 60,
        display: 'flex', alignItems: 'center',
        padding: '0 90px', justifyContent: 'space-between',
      }}>
        <Logo />
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {NAV_ITEMS_S.map(item => (
            <div key={item}
              onMouseEnter={() => (item === 'Products' || item === 'Services') && setActiveMega(item)}
              onMouseLeave={() => setActiveMega(null)}
              style={{
                fontFamily: RC, fontSize: 15, color: SS.white,
                padding: '0 14px', height: 60, display: 'flex', alignItems: 'center',
                cursor: 'pointer', letterSpacing: '0.01em',
                borderBottom: activeMega === item ? '3px solid white' : '3px solid transparent',
                boxSizing: 'border-box',
              }}
            >{item}</div>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
            <div style={{ width: 24, height: 16, background: SS.grayMid, borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 8, color: SS.primary, fontWeight: 700 }}>UK</span>
            </div>
            <span style={{ fontFamily: RC, fontSize: 14, color: SS.white }}>EN ▾</span>
          </div>
          <span style={{ color: SS.white, fontSize: 16, cursor: 'pointer', opacity: 0.85 }}>👤</span>
          <span style={{ color: SS.white, fontSize: 16, cursor: 'pointer', opacity: 0.85 }}>🛒</span>
        </div>
      </div>

      {/* Search bar strip */}
      <div style={{
        background: '#003660',
        padding: '14px 90px',
        position: 'relative',
      }}>
        <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative' }}>
          <SearchBar
            value={searchQuery}
            onChange={v => { setSearchQuery(v); setShowDropdown(true); }}
            onFocus={() => setShowDropdown(true)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            onSubmit={onSearchSubmit}
            size="large"
            placeholder="Search products, items, categories, know-how…"
          />
          {showDropdown && results && (
            <SearchDropdown results={results} query={searchQuery} />
          )}
        </div>

        {/* Popular tags */}
        <div style={{ maxWidth: 760, margin: '8px auto 0', display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontFamily: RC, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Popular:</span>
          {['Roundslings', 'Harness', 'LOLER', 'Lashing', 'Rescue kit'].map(tag => (
            <button key={tag} onClick={() => { setSearchQuery(tag); setShowDropdown(true); }} style={{
              fontFamily: RC, fontSize: 12, color: 'rgba(255,255,255,0.75)',
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
              padding: '3px 10px', cursor: 'pointer', borderRadius: 2,
              transition: 'all 0.15s',
            }}>{tag}</button>
          ))}
        </div>
      </div>

      {/* Mega menu */}
      {activeMega && (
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
          {(activeMega === 'Products'
            ? [
                { heading: 'Lifting', items: ['Round Slings', 'Web Slings', 'Chain Slings', 'Lifting Beams', 'Hooks & Hardware'] },
                { heading: 'Height Safety', items: ['Full-Body Harnesses', 'Lanyards', 'Retractable Lifelines', 'Rescue Kits', 'Anchor Points'] },
                { heading: 'Load Control', items: ['Ratchet Lashings', 'Cargo Nets', 'Corner Protectors', 'Dunnage Bags', 'Load Binders'] },
              ]
            : [
                { heading: 'Training', items: ['Lifting & Slinging', 'Height Safety', 'Confined Space', 'IRATA Rope Access'] },
                { heading: 'Inspection', items: ['Periodic Inspections', 'LOLER Compliance', 'Asset Management'] },
                { heading: 'Installation', items: ['Horizontal Lifelines', 'Anchor Systems', 'Safety Line Networks'] },
              ]
          ).map((col, i) => (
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

// ─── Header Option B: Full-width search overlay drops below nav ───────────────
function HeaderSearchExpanding({ activeMega, setActiveMega, searchQuery, setSearchQuery, showDropdown, setShowDropdown, onSearchSubmit }) {
  const [searchOpen, setSearchOpen] = React.useState(false);
  const results = filterData(searchQuery);

  const openSearch = () => { setSearchOpen(true); setShowDropdown(true); };
  const closeSearch = () => { setSearchOpen(false); setSearchQuery(''); setShowDropdown(false); };

  return (
    <div style={{ position: 'relative', zIndex: 100 }}>
      {/* Nav bar — always intact, never modified by search state */}
      <div style={{
        background: SS.primary, height: 72,
        display: 'flex', alignItems: 'center',
        padding: '0 90px', gap: 0,
      }}>
        <Logo />

        <div style={{ display: 'flex', alignItems: 'center', flex: 1, justifyContent: 'center' }}>
          {NAV_ITEMS_S.map(item => (
            <div key={item}
              onMouseEnter={() => !searchOpen && (item === 'Products' || item === 'Services') && setActiveMega(item)}
              onMouseLeave={() => setActiveMega(null)}
              style={{
                fontFamily: RC, fontSize: 15, color: SS.white,
                padding: '0 14px', height: 72, display: 'flex', alignItems: 'center',
                cursor: 'pointer',
                borderBottom: activeMega === item ? '3px solid white' : '3px solid transparent',
                boxSizing: 'border-box',
                opacity: searchOpen ? 0.4 : 1,
                transition: 'opacity 0.2s',
              }}
            >{item}</div>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {/* Search trigger button */}
          <div
            onClick={searchOpen ? closeSearch : openSearch}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: searchOpen ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.3)',
              padding: '8px 16px', cursor: 'pointer', borderRadius: 2,
              transition: 'background 0.2s', userSelect: 'none',
            }}
          >
            {searchOpen ? (
              <>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <line x1="1" y1="1" x2="13" y2="13" stroke="white" strokeWidth="1.75" strokeLinecap="round"/>
                  <line x1="13" y1="1" x2="1" y2="13" stroke="white" strokeWidth="1.75" strokeLinecap="round"/>
                </svg>
                <span style={{ fontFamily: RC, fontSize: 14, color: SS.white }}>Close</span>
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                  <circle cx="8.5" cy="8.5" r="5.75" stroke="white" strokeWidth="1.75"/>
                  <line x1="13" y1="13" x2="18" y2="18" stroke="white" strokeWidth="1.75" strokeLinecap="round"/>
                </svg>
                <span style={{ fontFamily: RC, fontSize: 14, color: 'rgba(255,255,255,0.85)' }}>Search</span>
              </>
            )}
          </div>
          <span style={{ color: SS.white, fontSize: 16, cursor: 'pointer', opacity: 0.85 }}>👤</span>
          <span style={{ color: SS.white, fontSize: 16, cursor: 'pointer', opacity: 0.85 }}>🛒</span>
        </div>
      </div>

      {/* Full-width search overlay — slides down below the nav bar */}
      <div style={{
        position: 'absolute', left: 0, right: 0, top: '100%',
        background: '#003660',
        maxHeight: searchOpen ? 600 : 0,
        overflow: searchOpen ? 'visible' : 'hidden',
        transition: 'max-height 0.28s cubic-bezier(0.4,0,0.2,1)',
        zIndex: 300,
        boxShadow: searchOpen ? '0 12px 48px rgba(0,0,0,0.28)' : 'none',
      }}>
        <div style={{
          padding: '24px 90px 20px',
          opacity: searchOpen ? 1 : 0,
          transform: searchOpen ? 'translateY(0)' : 'translateY(-8px)',
          transition: 'opacity 0.22s 0.06s, transform 0.22s 0.06s',
        }}>
          {/* Search input */}
          <div style={{ maxWidth: 840, margin: '0 auto', position: 'relative' }}>
            <SearchBar
              value={searchQuery}
              onChange={v => { setSearchQuery(v); setShowDropdown(true); }}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
              onSubmit={v => { onSearchSubmit && onSearchSubmit(v); setShowDropdown(false); }}
              size="large"
              placeholder="Search products, items, categories, know-how…"
            />

            {/* Dropdown anchored to the search input — no z-index fight with nav */}
            {showDropdown && results && (
              <SearchDropdown results={results} query={searchQuery} />
            )}
          </div>

          {/* Popular tags */}
          <div style={{ maxWidth: 840, margin: '12px auto 4px', display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontFamily: RC, fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>Popular:</span>
            {['Roundslings', 'Harness', 'LOLER', 'Lashing', 'Rescue kit'].map(tag => (
              <button key={tag} onClick={() => { setSearchQuery(tag); setShowDropdown(true); }} style={{
                fontFamily: RC, fontSize: 12, color: 'rgba(255,255,255,0.75)',
                background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
                padding: '3px 10px', cursor: 'pointer', borderRadius: 2,
                transition: 'all 0.15s',
              }}>{tag}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Dim backdrop over page content when search is open */}
      {searchOpen && (
        <div
          onClick={closeSearch}
          style={{
            position: 'fixed', inset: 0, top: 72,
            background: 'rgba(0,0,0,0.45)',
            zIndex: 200,
            animation: 'fadeInBackdrop 0.2s ease forwards',
          }}
        />
      )}

      {/* Mega menu (only when search closed) */}
      {!searchOpen && activeMega && (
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
          {(activeMega === 'Products'
            ? [
                { heading: 'Lifting', items: ['Round Slings', 'Web Slings', 'Chain Slings', 'Lifting Beams', 'Hooks & Hardware'] },
                { heading: 'Height Safety', items: ['Full-Body Harnesses', 'Lanyards', 'Retractable Lifelines', 'Rescue Kits', 'Anchor Points'] },
                { heading: 'Load Control', items: ['Ratchet Lashings', 'Cargo Nets', 'Corner Protectors', 'Dunnage Bags', 'Load Binders'] },
              ]
            : [
                { heading: 'Training', items: ['Lifting & Slinging', 'Height Safety', 'Confined Space', 'IRATA Rope Access'] },
                { heading: 'Inspection', items: ['Periodic Inspections', 'LOLER Compliance', 'Asset Management'] },
                { heading: 'Installation', items: ['Horizontal Lifelines', 'Anchor Systems', 'Safety Line Networks'] },
              ]
          ).map((col, i) => (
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

// ─── Search Results Page ───────────────────────────────────────────────────────
const FACETS = {
  type: { label: 'Type', options: ['Products', 'Items / SKUs', 'Categories', 'Know-How & News'] },
  category: { label: 'Category', options: ['Lifting', 'Height Safety', 'Load Control', 'Confined Spaces', 'Training'] },
  wll: { label: 'Working Load Limit', options: ['< 1t', '1t – 10t', '10t – 100t', '> 100t'] },
  price: { label: 'Price Range', options: ['< 50 €', '50 – 200 €', '200 – 500 €', '500 € +', 'On request'] },
  standard: { label: 'Standard / Norm', options: ['EN 1492-2', 'EN 354', 'EN 355', 'EN 360', 'LOLER'] },
};

const TYPE_TABS = ['All', 'Products', 'Items', 'Categories', 'Know-How & News'];

function FacetPanel({ selected, onToggle, onClear }) {
  return (
    <div style={{ width: 220, flexShrink: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <span style={{ fontFamily: RC, fontWeight: 700, fontSize: 15, color: SS.text }}>Filters</span>
        <span onClick={onClear} style={{ fontFamily: RC, fontSize: 12, color: SS.primary, cursor: 'pointer' }}>Clear all</span>
      </div>

      {Object.entries(FACETS).map(([key, facet]) => (
        <FacetGroup key={key} facetKey={key} label={facet.label} options={facet.options} selected={selected[key] || []} onToggle={onToggle} />
      ))}
    </div>
  );
}

function FacetGroup({ facetKey, label, options, selected, onToggle }) {
  const [open, setOpen] = React.useState(true);
  return (
    <div style={{ borderTop: `1px solid ${SS.border}`, paddingTop: 14, marginBottom: 14 }}>
      <div
        onClick={() => setOpen(!open)}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', marginBottom: open ? 10 : 0 }}
      >
        <span style={{ fontFamily: RC, fontWeight: 700, fontSize: 14, color: SS.text }}>{label}</span>
        <span style={{ fontSize: 12, color: SS.gray, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>▾</span>
      </div>
      {open && options.map(opt => {
        const checked = selected.includes(opt);
        return (
          <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0', cursor: 'pointer' }}>
            <div
              onClick={() => onToggle(facetKey, opt)}
              style={{
                width: 14, height: 14, border: `1.5px solid ${checked ? SS.primary : SS.grayMid}`,
                background: checked ? SS.primary : SS.white, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.1s', cursor: 'pointer',
              }}
            >
              {checked && <span style={{ color: SS.white, fontSize: 9, lineHeight: 1 }}>✓</span>}
            </div>
            <span style={{ fontFamily: RC, fontSize: 13, color: checked ? SS.primary : SS.text, fontWeight: checked ? 700 : 400 }}>{opt}</span>
          </label>
        );
      })}
    </div>
  );
}

function SearchResultCard({ type, data }) {
  const [hover, setHover] = React.useState(false);

  if (type === 'product') return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{
      border: `1px solid ${hover ? SS.primary : SS.border}`,
      cursor: 'pointer', transition: 'all 0.15s',
      boxShadow: hover ? '0 2px 12px rgba(0,75,115,0.1)' : 'none',
    }}>
      <div style={{ height: 140, background: SS.bgGray, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg, #e6edf2 0px, #e6edf2 1px, #edf2f6 1px, #edf2f6 12px)', opacity: 0.5 }} />
        <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(0,75,115,0.35)', position: 'relative' }}>{data.name}</span>
        <div style={{ position: 'absolute', top: 8, left: 8, background: SS.primary, color: SS.white, fontFamily: RC, fontSize: 10, fontWeight: 700, padding: '2px 6px', letterSpacing: '0.05em' }}>PRODUCT</div>
      </div>
      <div style={{ padding: '12px 14px' }}>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 14, color: SS.primary, marginBottom: 4 }}>{data.name}</div>
        <div style={{ fontFamily: RC, fontSize: 12, color: SS.gray, marginBottom: 8 }}>{data.cat} · {data.wll}</div>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 13, color: SS.text }}>{data.price}</div>
      </div>
    </div>
  );

  if (type === 'item') return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{
      border: `1px solid ${hover ? SS.primary : SS.border}`,
      cursor: 'pointer', padding: '14px', display: 'flex', gap: 12, alignItems: 'center',
      transition: 'all 0.15s', gridColumn: 'span 2',
    }}>
      <div style={{ width: 60, height: 60, background: SS.bgGray, border: `1px solid ${SS.border}`, flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: RC, fontSize: 11, fontWeight: 700, color: SS.primary, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>Item / SKU</div>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 14, color: SS.text, marginBottom: 2 }}>{data.name}</div>
        <div style={{ fontFamily: RC, fontSize: 12, color: SS.gray }}>
          <span style={{ fontFamily: 'monospace', background: SS.bgGray, padding: '1px 5px', marginRight: 6 }}>{data.code}</span>
          {data.wll} · {data.color}
        </div>
      </div>
      <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 13, color: SS.primary }}>View item →</div>
    </div>
  );

  if (type === 'category') return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{
      border: `1px solid ${hover ? SS.primary : SS.border}`,
      cursor: 'pointer', padding: '16px', display: 'flex', alignItems: 'center', gap: 14,
      transition: 'all 0.15s', gridColumn: 'span 2',
    }}>
      <div style={{ width: 48, height: 48, background: SS.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <span style={{ fontFamily: RC, fontSize: 9, color: SS.white, fontWeight: 700, letterSpacing: '0.05em', textAlign: 'center' }}>{data.parent.slice(0,3).toUpperCase()}</span>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: RC, fontSize: 11, fontWeight: 700, color: SS.primary, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>Category</div>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 15, color: SS.text }}>{data.name}</div>
        <div style={{ fontFamily: RC, fontSize: 12, color: SS.gray }}>{data.parent} · {data.count} products</div>
      </div>
      <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 13, color: SS.primary }}>Browse →</div>
    </div>
  );

  if (type === 'cms') return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{
      border: `1px solid ${hover ? SS.primary : SS.border}`,
      cursor: 'pointer', padding: '16px', display: 'flex', alignItems: 'flex-start', gap: 14,
      transition: 'all 0.15s', gridColumn: 'span 2',
    }}>
      <div style={{ width: 48, height: 48, background: SS.bgGray, border: `1px solid ${SS.border}`, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
        {data.type === 'News' ? '📰' : data.type === 'Services' ? '🔧' : '📖'}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: RC, fontSize: 11, fontWeight: 700, color: SS.primary, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>{data.type}</div>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 14, color: SS.text, lineHeight: 1.3, marginBottom: 4 }}>{data.title}</div>
        {data.date && <div style={{ fontFamily: RC, fontSize: 12, color: SS.gray }}>{data.date}</div>}
      </div>
      <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 13, color: SS.primary, flexShrink: 0 }}>Read →</div>
    </div>
  );

  return null;
}

function SearchResultsPage({ initialQuery = 'roundsling' }) {
  const [mega, setMega] = React.useState(null);
  const [query, setQuery] = React.useState(initialQuery);
  const [inputQuery, setInputQuery] = React.useState(initialQuery);
  const [showDrop, setShowDrop] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('All');
  const [selected, setSelected] = React.useState({});
  const [sort, setSort] = React.useState('Relevance');

  const toggleFacet = (key, val) => {
    setSelected(prev => {
      const cur = prev[key] || [];
      return { ...prev, [key]: cur.includes(val) ? cur.filter(v => v !== val) : [...cur, val] };
    });
  };

  // Build results list based on active tab
  const allResults = [
    ...SEARCH_DATA.products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.cat.toLowerCase().includes(query.toLowerCase())).map(p => ({ type: 'product', data: p })),
    ...SEARCH_DATA.items.filter(i => i.name.toLowerCase().includes(query.toLowerCase())).map(i => ({ type: 'item', data: i })),
    ...SEARCH_DATA.categories.filter(c => c.name.toLowerCase().includes(query.toLowerCase())).map(c => ({ type: 'category', data: c })),
    ...SEARCH_DATA.cms.filter(c => c.title.toLowerCase().includes(query.toLowerCase())).map(c => ({ type: 'cms', data: c })),
  ];

  const filtered = activeTab === 'All' ? allResults
    : activeTab === 'Products' ? allResults.filter(r => r.type === 'product')
    : activeTab === 'Items' ? allResults.filter(r => r.type === 'item')
    : activeTab === 'Categories' ? allResults.filter(r => r.type === 'category')
    : allResults.filter(r => r.type === 'cms');

  const typeCounts = {
    All: allResults.length,
    Products: allResults.filter(r => r.type === 'product').length,
    Items: allResults.filter(r => r.type === 'item').length,
    Categories: allResults.filter(r => r.type === 'category').length,
    'Know-How & News': allResults.filter(r => r.type === 'cms').length,
  };

  const activeFacetCount = Object.values(selected).flat().length;

  return (
    <div style={{ fontFamily: RC }}>
      <HeaderWithSearch
        activeMega={mega} setActiveMega={setMega}
        searchQuery={inputQuery} setSearchQuery={setInputQuery}
        showDropdown={showDrop} setShowDropdown={setShowDrop}
        onSearchSubmit={q => { setQuery(q); setShowDrop(false); }}
      />

      {/* Results layout */}
      <div style={{ display: 'flex', gap: 48, padding: '36px 90px', alignItems: 'flex-start', background: SS.white }}>
        {/* Left facet panel */}
        <FacetPanel selected={selected} onToggle={toggleFacet} onClear={() => setSelected({})} />

        {/* Right results */}
        <div style={{ flex: 1 }}>
          {/* Result summary + sort */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <span style={{ fontFamily: RC, fontWeight: 700, fontSize: 22, color: SS.text }}>
                {allResults.length} results
              </span>
              <span style={{ fontFamily: RC, fontSize: 16, color: SS.gray }}> for "{query}"</span>
              {activeFacetCount > 0 && (
                <span style={{ fontFamily: RC, fontSize: 13, color: SS.primary, marginLeft: 12, cursor: 'pointer' }}>
                  {activeFacetCount} filter{activeFacetCount > 1 ? 's' : ''} active ×
                </span>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontFamily: RC, fontSize: 13, color: SS.gray }}>Sort by:</span>
              <select value={sort} onChange={e => setSort(e.target.value)} style={{ fontFamily: RC, fontSize: 13, color: SS.text, border: `1px solid ${SS.border}`, padding: '5px 10px' }}>
                {['Relevance', 'Price: Low to High', 'Price: High to Low', 'Newest'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Type tabs */}
          <div style={{ display: 'flex', borderBottom: `1px solid ${SS.border}`, marginBottom: 24 }}>
            {TYPE_TABS.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                fontFamily: RC, fontSize: 14, fontWeight: activeTab === tab ? 700 : 400,
                color: activeTab === tab ? SS.primary : SS.gray,
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '10px 16px 8px',
                borderBottom: activeTab === tab ? `3px solid ${SS.primary}` : '3px solid transparent',
                marginBottom: -1, display: 'flex', alignItems: 'center', gap: 6,
              }}>
                {tab}
                <span style={{
                  fontFamily: RC, fontSize: 11, fontWeight: 700,
                  background: activeTab === tab ? SS.primary : SS.bgGray,
                  color: activeTab === tab ? SS.white : SS.gray,
                  padding: '1px 6px', borderRadius: 10,
                }}>{typeCounts[tab] || typeCounts['Know-How & News'] || 0}</span>
              </button>
            ))}
          </div>

          {/* Active filter chips */}
          {activeFacetCount > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
              {Object.entries(selected).flatMap(([key, vals]) =>
                vals.map(val => (
                  <div key={`${key}-${val}`} style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    background: SS.blueLight, border: `1px solid ${SS.primary}`,
                    padding: '4px 10px', fontFamily: RC, fontSize: 12, color: SS.primary,
                  }}>
                    {val}
                    <span onClick={() => toggleFacet(key, val)} style={{ cursor: 'pointer', fontWeight: 700 }}>×</span>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Results grid — mixed types */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 0', fontFamily: RC, fontSize: 15, color: SS.gray }}>
              No results in this category.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {filtered.map((r, i) => (
                <SearchResultCard key={i} type={r.type} data={r.data} />
              ))}
            </div>
          )}

          {filtered.length > 0 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, padding: '32px 0' }}>
              <button style={{ fontFamily: RC, fontSize: 14, background: 'none', border: `1px solid ${SS.border}`, padding: '8px 20px', cursor: 'pointer', color: SS.gray }}>‹ Prev</button>
              {[1,2,3].map(n => (
                <button key={n} style={{ fontFamily: RC, fontSize: 14, background: n===1 ? SS.primary : 'none', border: `1px solid ${n===1 ? SS.primary : SS.border}`, padding: '8px 14px', cursor: 'pointer', color: n===1 ? SS.white : SS.text }}>{n}</button>
              ))}
              <button style={{ fontFamily: RC, fontSize: 14, background: 'none', border: `1px solid ${SS.border}`, padding: '8px 20px', cursor: 'pointer', color: SS.gray }}>Next ›</button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

// ─── Search Showcase — header option A with live dropdown ──────────────────────
function SearchShowcaseA() {
  const [mega, setMega] = React.useState(null);
  const [q, setQ] = React.useState('supra');
  const [drop, setDrop] = React.useState(true);
  return (
    <div style={{ fontFamily: RC }}>
      <HeaderWithSearch
        activeMega={mega} setActiveMega={setMega}
        searchQuery={q} setSearchQuery={setQ}
        showDropdown={drop} setShowDropdown={setDrop}
        onSearchSubmit={() => setDrop(false)}
      />
      {/* Spacer to show dropdown */}
      <div style={{ height: 480, background: SS.bgGray, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: RC, fontSize: 16, color: SS.gray }}>← Search dropdown showing above</span>
      </div>
    </div>
  );
}

function SearchShowcaseB() {
  const [mega, setMega] = React.useState(null);
  const [q, setQ] = React.useState('harness');
  const [drop, setDrop] = React.useState(true);
  return (
    <div style={{ fontFamily: RC }}>
      <HeaderSearchExpanding
        activeMega={mega} setActiveMega={setMega}
        searchQuery={q} setSearchQuery={setQ}
        showDropdown={drop} setShowDropdown={setDrop}
        onSearchSubmit={() => setDrop(false)}
      />
      <div style={{ height: 480, background: SS.bgGray, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: RC, fontSize: 16, color: SS.gray }}>← Expanding search dropdown showing above</span>
      </div>
    </div>
  );
}

// Attach to window for design canvas
Object.assign(window, {
  SearchResultsPage, SearchShowcaseA, SearchShowcaseB,
  HeaderWithSearch, SearchDropdown,
  SS: window.SS, RC: window.RC,
});
