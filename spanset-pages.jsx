
// ─── Shared sub-components (relies on SS, RC, Logo, Footer, Header from spanset-components.jsx) ───

// Left sidebar for category/product listing pages
function CategorySidebar({ category, subcategories, active, onSelect }) {
  return (
    <div style={{ width: 220, flexShrink: 0 }}>
      <div style={{
        fontFamily: RC, fontWeight: 700, fontSize: 20, color: SS.primary,
        marginBottom: 20, paddingBottom: 8, borderBottom: `3px solid ${SS.primary}`,
      }}>{category}</div>
      {subcategories.map(sub => (
        <div key={sub} onClick={() => onSelect && onSelect(sub)} style={{
          fontFamily: RC, fontSize: 16,
          color: active === sub ? SS.primary : SS.gray,
          fontWeight: active === sub ? 700 : 400,
          padding: '8px 0', borderBottom: `1px solid ${SS.border}`,
          cursor: 'pointer', transition: 'color 0.1s',
        }}
        onMouseEnter={e => { if (active !== sub) e.currentTarget.style.color = SS.primary; }}
        onMouseLeave={e => { if (active !== sub) e.currentTarget.style.color = SS.gray; }}
        >{sub}</div>
      ))}
    </div>
  );
}

// Filter dropdowns bar
function FilterBar({ filters }) {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 24, flexWrap: 'wrap' }}>
      {filters.map(f => (
        <div key={f} style={{
          display: 'flex', alignItems: 'center', gap: 8,
          border: `1px solid ${SS.primary}`, padding: '6px 14px',
          fontFamily: RC, fontSize: 14, color: SS.primary, cursor: 'pointer',
        }}>
          {f} <span style={{ fontSize: 10, opacity: 0.6 }}>▾</span>
        </div>
      ))}
      <div style={{
        border: `1px solid ${SS.border}`, padding: '6px 14px',
        fontFamily: RC, fontSize: 14, color: SS.gray, cursor: 'pointer',
      }}>+ Filters</div>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={{ fontFamily: RC, fontSize: 13, color: SS.gray }}>Order: <strong style={{ color: SS.text }}>by relevance</strong></span>
        <div style={{ display: 'flex', gap: 4 }}>
          {['⊞', '☰'].map((icon, i) => (
            <div key={i} style={{
              width: 28, height: 28, border: `1px solid ${i===0 ? SS.primary : SS.border}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: i===0 ? SS.primary : 'transparent', cursor: 'pointer',
              color: i===0 ? SS.white : SS.gray, fontSize: 14,
            }}>{icon}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Generic product grid card (full size, 4-col)
function GridProductCard({ name, desc, tag, wll, dim, price }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        border: hover ? `1px solid ${SS.primary}` : `1px solid ${SS.border}`,
        background: SS.white, cursor: 'pointer',
        transition: 'border-color 0.15s, box-shadow 0.15s',
        boxShadow: hover ? '0 2px 12px rgba(0,75,115,0.1)' : 'none',
      }}
    >
      <div style={{
        height: 180, background: SS.bgGray, position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: `repeating-linear-gradient(45deg, #e6edf2 0px, #e6edf2 1px, #edf2f6 1px, #edf2f6 12px)`,
          opacity: 0.6,
        }} />
        <span style={{ fontFamily: 'monospace', fontSize: 10, color: 'rgba(0,75,115,0.35)', position: 'relative', textAlign: 'center', padding: '0 8px' }}>{name}</span>
      </div>
      <div style={{ padding: '14px 16px' }}>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 15, color: SS.primary, marginBottom: 5 }}>{name}</div>
        <div style={{ fontFamily: RC, fontSize: 13, color: SS.text, lineHeight: 1.5, marginBottom: 10, minHeight: 38 }}>{desc}</div>
        {tag && <div style={{ fontFamily: RC, fontSize: 12, color: SS.gray, marginBottom: 8, fontStyle: 'italic' }}>{tag}</div>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 10 }}>
          {wll && <span style={{ fontFamily: RC, fontSize: 11, color: SS.gray, border: `1px solid ${SS.border}`, padding: '2px 8px' }}>{wll}</span>}
          {dim && <span style={{ fontFamily: RC, fontSize: 11, color: SS.gray, border: `1px solid ${SS.border}`, padding: '2px 8px' }}>{dim}</span>}
        </div>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 14, color: SS.text }}>{price}</div>
      </div>
    </div>
  );
}

// Pagination
function Pagination({ current, total }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, padding: '24px 0' }}>
      <button style={{ fontFamily: RC, fontSize: 16, background: 'none', border: 'none', color: SS.gray, cursor: 'pointer', padding: '4px 8px' }}>‹</button>
      <span style={{ fontFamily: RC, fontSize: 14, color: SS.text }}>Page {current} of {total}</span>
      <button style={{ fontFamily: RC, fontSize: 16, background: 'none', border: 'none', color: SS.gray, cursor: 'pointer', padding: '4px 8px' }}>›</button>
    </div>
  );
}

// Customer Service form
function CustomerServiceForm() {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80,
      padding: '48px 0', borderTop: `1px solid ${SS.border}`,
    }}>
      <div>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 16, color: SS.primary, marginBottom: 8 }}>SpanSet Training Services</div>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 22, color: SS.text, marginBottom: 12, lineHeight: 1.25 }}>Knowledge is as important as the right equipment</div>
        <div style={{ fontFamily: RC, fontSize: 14, color: SS.gray, lineHeight: 1.65, marginBottom: 28 }}>
          Trust SpanSet the Market Leaders, successfully training 25,000+ candidates annually — online, on site, at our Training Centre
        </div>
        <div style={{ borderTop: `1px solid ${SS.border}`, paddingTop: 20 }}>
          <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 16, color: SS.primary, marginBottom: 8 }}>SpanSet Certified</div>
          <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 22, color: SS.text, lineHeight: 1.25 }}>
            ¿Do you need a customised and manufacturer certified solution?
          </div>
        </div>
      </div>
      <div>
        <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 20, color: SS.text, marginBottom: 20 }}>Customer service</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <input placeholder="Name*" style={{ fontFamily: RC, fontSize: 14, padding: '10px 12px', border: `1px solid ${SS.border}`, outline: 'none' }} />
            <input placeholder="Company Name" style={{ fontFamily: RC, fontSize: 14, padding: '10px 12px', border: `1px solid ${SS.border}`, outline: 'none' }} />
          </div>
          <input placeholder="E-mail*" style={{ fontFamily: RC, fontSize: 14, padding: '10px 12px', border: `1px solid ${SS.border}`, outline: 'none' }} />
          <input placeholder="Phone" style={{ fontFamily: RC, fontSize: 14, padding: '10px 12px', border: `1px solid ${SS.border}`, outline: 'none' }} />
          <textarea placeholder="How can we help you?*" rows={3} style={{ fontFamily: RC, fontSize: 14, padding: '10px 12px', border: `1px solid ${SS.border}`, outline: 'none', resize: 'none' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: RC, fontSize: 12, color: SS.gray }}>I allow SpanSet to contact me via email or phone call*</span>
            <button style={{
              fontFamily: RC, fontWeight: 700, fontSize: 14, color: SS.white,
              background: SS.primary, border: 'none', padding: '10px 24px', cursor: 'pointer',
            }}>Send ›</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE 1: Category Landing (e.g. "Lifting") ────────────────────────────────

const LIFTING_SUBCATS = [
  { name: 'Roundslings', note: 'WLL 1 – 300t' },
  { name: 'Webslings', note: 'WLL 1 – 50t' },
  { name: 'Protection', note: '' },
  { name: 'Accessories', note: '' },
  { name: 'Wire Ropes', note: '' },
  { name: 'Lifting points', note: '' },
  { name: 'Terminals', note: '' },
  { name: 'Chain Hoist', note: '' },
];
const ALL_SUBCATS = LIFTING_SUBCATS.map(s => s.name);

const CAT_PRODUCTS = [
  { name: 'SupraPlusX', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 1 - 10t', dim: '0.5 - 20 m', price: 'From 20 €' },
  { name: 'Magnum', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 10 - 300t', dim: '0.5 - 20 m', price: 'From 20 €' },
  { name: 'MagnumX', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 10 - 300t', dim: '0.5 - 20 m', price: '20 €' },
  { name: 'MagnumForce', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 10 - 300t', dim: '0.5 - 20 m', price: '20 €' },
];

function CategoryPage() {
  const [mega, setMega] = React.useState(null);
  const [activeSub, setActiveSub] = React.useState('Roundslings');
  const [activeTab, setActiveTab] = React.useState('Featured Products');

  // Subcategory image tiles (2 visible)
  const imgSubcats = ['Webslings', 'Accessories'];

  return (
    <div style={{ fontFamily: RC }}>
      <Header activeMega={mega} setActiveMega={setMega} />

      <div style={{ padding: '12px 90px', borderBottom: `1px solid ${SS.border}` }}>
        <span style={{ fontFamily: RC, fontSize: 16, color: SS.primary, cursor: 'pointer' }}>Home /</span>
        <span style={{ fontFamily: RC, fontSize: 16, color: SS.gray }}> Lifting</span>
      </div>

      <div style={{ display: 'flex', gap: 48, padding: '36px 90px', alignItems: 'flex-start' }}>
        {/* Left sidebar */}
        <CategorySidebar
          category="Lifting"
          subcategories={ALL_SUBCATS}
          active={activeSub}
          onSelect={setActiveSub}
        />

        {/* Main content */}
        <div style={{ flex: 1 }}>
          {/* Subcategory image cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
            {imgSubcats.map(sub => (
              <div key={sub} style={{
                position: 'relative', height: 220, background: SS.grayMid, overflow: 'hidden', cursor: 'pointer',
              }}>
                <div style={{
                  position: 'absolute', inset: 0,
                  background: `repeating-linear-gradient(135deg, #b8c8d4 0px, #b8c8d4 1px, #c4d0da 1px, #c4d0da 14px)`,
                  opacity: 0.6,
                }} />
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.5))',
                  padding: '24px 24px 20px',
                }}>
                  <span style={{ fontFamily: RC, fontWeight: 700, fontSize: 24, color: SS.white }}>{sub}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Products / Discover tabs */}
          <div style={{ borderBottom: `1px solid ${SS.border}`, display: 'flex', marginBottom: 24 }}>
            {['Featured Products', 'Discover'].map(t => (
              <button key={t} onClick={() => setActiveTab(t)} style={{
                fontFamily: RC, fontSize: 16, fontWeight: activeTab === t ? 700 : 400,
                color: activeTab === t ? SS.primary : SS.gray,
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '12px 20px 8px',
                borderBottom: activeTab === t ? `3px solid ${SS.primary}` : '3px solid transparent',
                marginBottom: -1,
              }}>{t}</button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {CAT_PRODUCTS.map(p => <GridProductCard key={p.name} {...p} />)}
          </div>

          {/* Pagination dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, padding: '24px 0' }}>
            {[0,1,2,3,4].map(i => (
              <div key={i} style={{ width: i===0 ? 24 : 8, height: 8, background: i===0 ? SS.primary : SS.grayMid, borderRadius: 4 }} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

// ─── PAGE 2: Filtered Product Listing (Confined Spaces / Safety Lines) ─────────

const CONFINED_SUBCATS = ['Lanyards and Rope Lines', 'Harnesses', 'Self-Retracting Lifelines', 'Application Based Safety Kits', 'Anchors', 'Systems for confined spaces', 'Safety Lines', 'Components and spare parts'];

const CONFINED_PRODUCTS = [
  { name: 'Davit H-Base Kit', desc: 'Xtracta confined space systems for safe access, egress and emergency rescue.', tag: 'Complete equipment', price: 'From 875 €' },
  { name: 'Davit Manhole Guard Rail Kit', desc: 'Xtracta confined space systems for safe access, egress and emergency rescue.', tag: 'Complete equipment', price: 'From 540 €' },
  { name: 'Fixed Semi-Dvit', desc: 'Xtracta confined space systems for safe access, egress and emergency rescue.', tag: 'Complete equipment', price: '350 €' },
  { name: 'Xtracta Davit System Kit', desc: 'Xtracta confined space systems for safe access, egress and emergency rescue.', tag: 'Complete equipment', price: 'Consult' },
  { name: 'Xtracta Davit System Kit', desc: 'Xtracta confined space systems for safe access, egress and emergency rescue.', tag: 'Complete equipment', price: 'From 900 €' },
  { name: 'Xtracta HD Tripod', desc: 'Heavy Duty Tripod for Confined Space Entry.', tag: 'Tripod', price: 'From 300 €' },
  { name: 'Trailer Hitch Mount', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', tag: 'Components · Davit System', price: '467 €' },
  { name: 'Twintex', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', tag: 'Complete equipment', price: '1210 €' },
];

const RELATED_PRODUCTS = [
  { name: 'Saverline SRL Recovery', desc: 'Self-Retracting Lifeline with Recovery Function.', specs: ['12 – 65 m', 'Self-Retracting'], price: 'From 450 €' },
  { name: 'Saverline for work platforms', desc: 'Slimline fall arrest with aluminium housing.', specs: ['1.8 m', 'Self-Retracting'], price: 'From 200 €' },
  { name: 'X-Harnesses with Belt', desc: '4 Point Full Body Harness with Positioning Belt.', specs: ['4 points', 'Size M/L – XL'], price: '130 €' },
  { name: 'Gotcha CRD Ladder', desc: 'Controlled Rated Descent Ladder Rescue Kit.', specs: ['50 – 200 m', 'Automatic descender'], price: '200 €' },
];

function ProductListingPage() {
  const [mega, setMega] = React.useState(null);
  const [activeSub, setActiveSub] = React.useState('Systems for confined spaces');
  const [activeTab, setActiveTab] = React.useState('Product Guide');
  const [viewMode, setViewMode] = React.useState('grid');

  return (
    <div style={{ fontFamily: RC }}>
      <Header activeMega={mega} setActiveMega={setMega} />

      <div style={{ padding: '12px 90px', borderBottom: `1px solid ${SS.border}` }}>
        <span style={{ fontFamily: RC, fontSize: 13, color: SS.primary, cursor: 'pointer' }}>Home /</span>
        <span style={{ fontFamily: RC, fontSize: 13, color: SS.primary, cursor: 'pointer' }}> Height Safety /</span>
        <span style={{ fontFamily: RC, fontSize: 13, color: SS.gray }}> Systems for confined spaces</span>
      </div>

      <div style={{ display: 'flex', gap: 48, padding: '36px 90px', alignItems: 'flex-start' }}>
        {/* Left sidebar */}
        <CategorySidebar
          category="Height Safety"
          subcategories={CONFINED_SUBCATS}
          active={activeSub}
          onSelect={setActiveSub}
        />

        {/* Main */}
        <div style={{ flex: 1 }}>
          <h1 style={{ fontFamily: RC, fontWeight: 700, fontSize: 32, color: SS.black, margin: '0 0 16px', letterSpacing: '-0.01em' }}>
            Systems for confined spaces
          </h1>

          {/* Discover / Product Guide tabs */}
          <div style={{ borderBottom: `1px solid ${SS.border}`, display: 'flex', marginBottom: 24 }}>
            {['Discover', 'Product Guide'].map(t => (
              <button key={t} onClick={() => setActiveTab(t)} style={{
                fontFamily: RC, fontSize: 15, fontWeight: activeTab === t ? 700 : 400,
                color: activeTab === t ? SS.primary : SS.gray,
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '10px 20px 8px',
                borderBottom: activeTab === t ? `3px solid ${SS.primary}` : '3px solid transparent',
                marginBottom: -1,
              }}>{t}</button>
            ))}
          </div>

          {/* Product Guide illustration placeholder */}
          {activeTab === 'Product Guide' && (
            <div style={{
              height: 220, background: '#e8edf2', marginBottom: 24,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative', overflow: 'hidden', border: `1px solid ${SS.border}`,
            }}>
              <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg, #dde5ec 0px, #dde5ec 1px, #e8edf2 1px, #e8edf2 20px)', opacity: 0.5 }} />
              <span style={{ fontFamily: 'monospace', fontSize: 12, color: 'rgba(0,75,115,0.4)', position: 'relative' }}>product guide illustration — confined space safety systems</span>
            </div>
          )}

          {/* Products heading + filters */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h2 style={{ fontFamily: RC, fontWeight: 700, fontSize: 24, color: SS.black, margin: 0 }}>Products</h2>
          </div>
          <FilterBar filters={['Category', 'Dimension', 'Price Range', 'Application']} />

          {/* Product grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 8 }}>
            {CONFINED_PRODUCTS.map(p => <GridProductCard key={p.name + p.price} {...p} />)}
          </div>
          <Pagination current={1} total={5} />

          {/* Related products */}
          <div style={{ marginTop: 24, paddingTop: 24, borderTop: `1px solid ${SS.border}` }}>
            <div style={{ fontFamily: RC, fontWeight: 700, fontSize: 18, color: SS.text, marginBottom: 20 }}>Related products</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 8 }}>
              {RELATED_PRODUCTS.map(p => <GridProductCard key={p.name} name={p.name} desc={p.desc} wll={p.specs?.[0]} dim={p.specs?.[1]} price={p.price} />)}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, padding: '16px 0' }}>
              {[0,1,2,3,4].map(i => (
                <div key={i} style={{ width: i===0 ? 24 : 8, height: 8, background: i===0 ? SS.primary : SS.grayMid, borderRadius: 4 }} />
              ))}
            </div>
          </div>

          <CustomerServiceForm />
        </div>
      </div>
      <Footer />
    </div>
  );
}

// ─── PAGE 3: Roundslings with Comparison Table ─────────────────────────────────

const SLING_TABLE_DATA = [
  { name: 'SupraPlus X', material: 'Polyester', wll: '1t – 100t', labelProtect: true, chipRfid: false, reinforce: true, loadCap: 'Print' },
  { name: 'Magnum X', material: 'Polyester', wll: '1t – 100t', labelProtect: true, chipRfid: true, reinforce: false, loadCap: 'Sewn' },
  { name: 'MagnumForce', material: 'Polyester', wll: '1t – 100t', labelProtect: true, chipRfid: true, reinforce: true, loadCap: 'Sewn' },
  { name: 'MagnumPlus', material: 'Polyester', wll: '1t – 100t', labelProtect: true, chipRfid: false, reinforce: false, loadCap: 'Sewn' },
];

const SLING_PRODUCTS = [
  { name: 'SupraPlusX', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 1 - 10t', dim: '0.5 - 20 m', price: 'From 20 €' },
  { name: 'Magnum', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 1 - 10t', dim: '0.5 - 20 m', price: 'From 20 €' },
  { name: 'MagnumX', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 10 - 300t', dim: '0.5 - 20 m', price: '20 €' },
  { name: 'MagnumX', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 10 - 300t', dim: '0.5 - 20 m', price: '20 €' },
  { name: 'Magnum', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 1 - 10t', dim: '0.5 - 20 m', price: 'From 20 €' },
  { name: 'LiftFix RS', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 10 - 300t', dim: '0.5 - 20 m', price: 'From 20 €' },
  { name: 'Twintex', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 10 - 300t', dim: '0.5 - 20 m', price: '20 €' },
  { name: 'Twintex', desc: 'Designed for securing persons and is suitable for mounting on concrete, steel and wood.', wll: 'WLL 10 - 300t', dim: '0.5 - 20 m', price: '20 €' },
];

function Checkmark({ checked }) {
  return (
    <div style={{
      width: 16, height: 16,
      background: checked ? SS.primary : 'transparent',
      border: checked ? 'none' : `1px solid ${SS.border}`,
      margin: '0 auto',
    }} />
  );
}

function SlingsTablePage() {
  const [mega, setMega] = React.useState(null);
  const [activeSub, setActiveSub] = React.useState('Roundslings');
  const [activeTab, setActiveTab] = React.useState('Product Guide');
  const [showMore, setShowMore] = React.useState(false);

  return (
    <div style={{ fontFamily: RC }}>
      <Header activeMega={mega} setActiveMega={setMega} />

      <div style={{ padding: '12px 90px', borderBottom: `1px solid ${SS.border}` }}>
        <span style={{ fontFamily: RC, fontSize: 13, color: SS.primary, cursor: 'pointer' }}>Home /</span>
        <span style={{ fontFamily: RC, fontSize: 13, color: SS.primary, cursor: 'pointer' }}> Lifting /</span>
        <span style={{ fontFamily: RC, fontSize: 13, color: SS.gray }}> Roundslings</span>
      </div>

      <div style={{ display: 'flex', gap: 48, padding: '36px 90px', alignItems: 'flex-start' }}>
        {/* Sidebar */}
        <CategorySidebar
          category="Lifting"
          subcategories={ALL_SUBCATS}
          active={activeSub}
          onSelect={setActiveSub}
        />

        {/* Main */}
        <div style={{ flex: 1 }}>
          <h1 style={{ fontFamily: RC, fontWeight: 700, fontSize: 32, color: SS.black, margin: '0 0 16px' }}>Roundslings</h1>

          {/* Tabs */}
          <div style={{ borderBottom: `1px solid ${SS.border}`, display: 'flex', marginBottom: 24 }}>
            {['Discover', 'Product Guide'].map(t => (
              <button key={t} onClick={() => setActiveTab(t)} style={{
                fontFamily: RC, fontSize: 15, fontWeight: activeTab === t ? 700 : 400,
                color: activeTab === t ? SS.primary : SS.gray,
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '10px 20px 8px',
                borderBottom: activeTab === t ? `3px solid ${SS.primary}` : '3px solid transparent',
                marginBottom: -1,
              }}>{t}</button>
            ))}
          </div>

          {/* Comparison table */}
          {activeTab === 'Product Guide' && (
            <div style={{ marginBottom: 32 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: RC, fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${SS.border}` }}>
                    <th style={{ padding: '10px 12px', textAlign: 'left', width: '20%', color: SS.text, fontWeight: 700 }}></th>
                    {['Material', 'WLL', 'Label Protection', 'Chip RFID', 'Reinforcing thread', 'Load Capacity'].map(h => (
                      <th key={h} style={{ padding: '10px 12px', textAlign: 'left', color: SS.text, fontWeight: 700 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SLING_TABLE_DATA.map((row, i) => (
                    <tr key={row.name} style={{ borderBottom: `1px solid ${SS.border}`, background: i % 2 === 0 ? SS.white : 'rgba(196,196,196,0.05)' }}>
                      <td style={{ padding: '14px 12px', fontWeight: 700, color: SS.text }}>
                        {row.name}
                        {/* Small product image placeholder */}
                        {i >= 2 && (
                          <div style={{ width: 80, height: 20, background: `repeating-linear-gradient(90deg, #e8a060 0px, #e8a060 8px, #d4905a 8px, #d4905a 16px)`, marginTop: 4, opacity: 0.7 }} />
                        )}
                      </td>
                      <td style={{ padding: '14px 12px', color: SS.gray }}>{row.material}</td>
                      <td style={{ padding: '14px 12px', color: SS.gray }}>{row.wll}</td>
                      <td style={{ padding: '14px 12px', textAlign: 'center' }}><Checkmark checked={row.labelProtect} /></td>
                      <td style={{ padding: '14px 12px', textAlign: 'center' }}><Checkmark checked={row.chipRfid} /></td>
                      <td style={{ padding: '14px 12px', textAlign: 'center' }}><Checkmark checked={row.reinforce} /></td>
                      <td style={{ padding: '14px 12px', color: SS.gray }}>{row.loadCap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div
                onClick={() => setShowMore(!showMore)}
                style={{ fontFamily: RC, fontSize: 14, color: SS.primary, cursor: 'pointer', textAlign: 'right', marginTop: 10 }}
              >
                {showMore ? '– Show fewer attributes' : '+ Compare more attributes'}
              </div>
            </div>
          )}

          {/* Products heading + filters */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h2 style={{ fontFamily: RC, fontWeight: 700, fontSize: 24, color: SS.black, margin: 0 }}>Products</h2>
          </div>
          <FilterBar filters={['Working Load Limit', 'Dimension', 'Price Range', 'Label Protection']} />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {SLING_PRODUCTS.map((p, i) => <GridProductCard key={i} {...p} />)}
          </div>
          <Pagination current={1} total={5} />
        </div>
      </div>
      <Footer />
    </div>
  );
}

Object.assign(window, {
  CategoryPage, ProductListingPage, SlingsTablePage,
});
