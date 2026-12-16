import React, { useEffect, useMemo, useState } from "react";
import {
  Menu, X, Leaf, TreePine, Sprout, ArrowRight, ArrowUpRight, QrCode,
  Compass, ShoppingBag, Award, MapPin, Search, ChevronRight, Check,
  UserRound, LayoutDashboard, BarChart3, Users, ScanLine, LogOut,
  Globe2, Heart, Plus, LockKeyhole, Smartphone, Flower2, Sparkles
} from "lucide-react";

const initialProducts = [
  { id: 1, name: "Amla Wellness", category: "Immunity", description: "A traditional source of vitamin C, presented as part of a balanced wellness routine.", price: "₹399", tag: "Bestseller", image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f2?auto=format&fit=crop&w=900&q=85" },
  { id: 2, name: "Herbal Hair Care", category: "Hair Care", description: "Plant-inspired hair care with carefully selected botanical ingredients.", price: "₹549", tag: "Plant powered", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85" },
  { id: 3, name: "Tulsi Herbal Blend", category: "Daily Wellness", description: "A soothing herbal blend inspired by the everyday tradition of tulsi.", price: "₹249", tag: "Nature's pick", image: "https://images.unsplash.com/photo-1544787219-7f47dat?auto=format&fit=crop&w=900&q=85" },
];

const zones = [
  { id: "01", name: "Medicinal Plant Trail", type: "Discover", desc: "Meet the plants that have shaped generations of traditional knowledge.", icon: Sprout, image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85" },
  { id: "02", name: "Forest Wisdom", type: "Learn", desc: "Explore forest origins, biodiversity and approved traditional knowledge.", icon: TreePine, image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85" },
  { id: "03", name: "Plant to Product", type: "Experience", desc: "Follow the journey from botanical source to finished product.", icon: Flower2, image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=85" },
];

const readStore = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

function App() {
  const [page, setPage] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [visitor, setVisitor] = useState(() => readStore("df_visitor", null));
  const [stamps, setStamps] = useState(() => readStore("df_stamps", []));
  const [saved, setSaved] = useState(() => readStore("df_saved", []));
  const [registrations, setRegistrations] = useState(() => readStore("df_registrations", []));
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [showRegister, setShowRegister] = useState(false);
  const [showScan, setShowScan] = useState(false);
  const [toast, setToast] = useState("");
  const [adminUnlocked, setAdminUnlocked] = useState(false);

  useEffect(() => localStorage.setItem("df_visitor", JSON.stringify(visitor)), [visitor]);
  useEffect(() => localStorage.setItem("df_stamps", JSON.stringify(stamps)), [stamps]);
  useEffect(() => localStorage.setItem("df_saved", JSON.stringify(saved)), [saved]);
  useEffect(() => localStorage.setItem("df_registrations", JSON.stringify(registrations)), [registrations]);

  const notify = (msg) => { setToast(msg); window.setTimeout(() => setToast(""), 2600); };
  const navigate = (next) => { setPage(next); setMobileMenu(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const addStamp = (id) => {
    if (stamps.includes(id)) return notify("You have already collected this stamp.");
    const next = [...stamps, id]; setStamps(next); notify("Forest passport updated — stamp collected!");
  };
  const toggleSave = (id) => setSaved(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const products = useMemo(() => initialProducts.filter(p =>
    (category === "All" || p.category === category) &&
    (p.name.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase()))
  ), [category, query]);

  const navItems = [
    ["home", "Home"], ["forest", "Explore Forest"], ["products", "Products"], ["passport", "My Passport"]
  ];

  return (
    <div className="app-shell">
      <header className="navbar">
        <button className="brand" onClick={() => navigate("home")} aria-label="Digital Forest home">
          <span className="brand-mark"><TreePine size={25}/></span>
          <span><b>DIGITAL FOREST</b><small>EXPERIENCE MELA</small></span>
        </button>
        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          {navItems.map(([id, label]) => <button key={id} className={page === id ? "nav-link active" : "nav-link"} onClick={() => navigate(id)}>{label}</button>)}
          <button className="nav-mobile-cta" onClick={() => setShowRegister(true)}>{visitor ? "Passport ready" : "Get your passport"} <ArrowRight size={16}/></button>
        </nav>
        <div className="nav-actions">
          <button className="nav-cta" onClick={() => visitor ? navigate("passport") : setShowRegister(true)}>{visitor ? "My Passport" : "Get your passport"} <ArrowUpRight size={16}/></button>
          <button className="icon-button menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        {page === "home" && <Home navigate={navigate} openRegister={() => setShowRegister(true)} visitor={visitor}/>}
        {page === "forest" && <Forest stamps={stamps} addStamp={addStamp}/>}
        {page === "products" && <Products products={products} category={category} setCategory={setCategory} query={query} setQuery={setQuery} saved={saved} toggleSave={toggleSave}/>}
        {page === "passport" && <Passport visitor={visitor} stamps={stamps} saved={saved} openRegister={() => setShowRegister(true)} openScan={() => setShowScan(true)} navigate={navigate}/>}
        {page === "admin" && <Admin registrations={registrations} products={initialProducts} stamps={stamps} unlocked={adminUnlocked} unlock={() => setAdminUnlocked(true)}/>}
      </main>

      <Footer navigate={navigate} openAdmin={() => navigate("admin")}/>
      {showRegister && <RegisterModal onClose={() => setShowRegister(false)} onSubmit={(data) => {
        const record = { ...data, id: "DF" + Math.random().toString(36).slice(2, 8).toUpperCase(), date: new Date().toISOString() };
        setVisitor(record); setRegistrations(prev => [record, ...prev]); setShowRegister(false); navigate("passport"); notify("Welcome! Your Digital Forest Passport is ready.");
      }}/>}
      {showScan && <ScanModal onClose={() => setShowScan(false)} onScan={addStamp}/>}
      {toast && <div className="toast"><Check size={17}/>{toast}</div>}
    </div>
  );
}

function Home({ navigate, openRegister, visitor }) {
  return <>
    <section className="hero">
      <div className="hero-bg"/>
      <div className="hero-overlay"/>
      <div className="hero-content">
        <div className="eyebrow light"><span/> A JOURNEY INTO NATURE'S WISDOM</div>
        <h1>Reconnect with<br/><em>the roots</em> of life.</h1>
        <p>Step into a living world of medicinal plants, forest wisdom and Ayurveda. Discover nature's stories, one experience at a time.</p>
        <div className="hero-buttons">
          <button className="btn btn-cream" onClick={() => navigate("forest")}>Explore the forest <ArrowRight size={17}/></button>
          <button className="btn btn-glass" onClick={visitor ? () => navigate("passport") : openRegister}>{visitor ? "View my passport" : "Create your passport"} <ArrowUpRight size={17}/></button>
        </div>
        <div className="hero-note"><span className="note-icon"><Leaf size={17}/></span><span><b>Nature. Knowledge. Wellbeing.</b><small>An immersive digital experience</small></span></div>
      </div>
      <div className="hero-side-label">DIGITAL FOREST · EST. IN NATURE</div>
      <div className="hero-bottom"><span>01 / 03</span><span className="hero-line"/><span>SCROLL TO EXPLORE</span></div>
    </section>

    <section className="intro section-pad">
      <div className="intro-image-wrap"><img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=90" alt="Sunlight through a green forest"/><div className="image-caption"><TreePine size={17}/> A world worth protecting</div></div>
      <div className="intro-copy">
        <div className="eyebrow"><span/> THE DIGITAL FOREST EXPERIENCE</div>
        <h2>Where ancient wisdom meets a <em>greener tomorrow.</em></h2>
        <p>Explore the remarkable relationship between forests, medicinal plants and everyday wellbeing. This experience brings approved knowledge and curated stories closer to you.</p>
        <button className="text-link" onClick={() => navigate("forest")}>Discover our experience <ArrowRight size={17}/></button>
        <div className="stat-row"><div><b>01</b><span>Explore nature</span></div><div><b>02</b><span>Collect experiences</span></div><div><b>03</b><span>Carry your passport</span></div></div>
      </div>
    </section>

    <section className="zones-section section-pad">
      <div className="section-heading"><div><div className="eyebrow"><span/> YOUR JOURNEY STARTS HERE</div><h2>Explore the <em>experience</em></h2></div><button className="text-link" onClick={() => navigate("forest")}>View all experiences <ArrowRight size={17}/></button></div>
      <div className="zone-grid">{zones.map((z, i) => <article className="zone-card" key={z.id}><div className="zone-image"><img src={z.image} alt={z.name}/><span className="zone-number">{z.id}</span></div><div className="zone-info"><span className="card-kicker">{z.type} · EXPERIENCE</span><h3>{z.name}</h3><p>{z.desc}</p><button className="round-arrow" onClick={() => navigate("forest")} aria-label={`Explore ${z.name}`}><ArrowUpRight size={19}/></button></div></article>)}</div>
    </section>

    <section className="passport-banner">
      <div className="passport-banner-bg"/>
      <div className="passport-banner-content"><div className="eyebrow light"><span/> YOUR PERSONAL NATURE JOURNEY</div><h2>Every discovery<br/>deserves a <em>stamp.</em></h2><p>Create your Digital Forest Passport. Collect stamps as you explore, keep track of your journey and revisit the products you love.</p><button className="btn btn-cream" onClick={openRegister}>Get your forest passport <ArrowRight size={17}/></button></div>
      <div className="passport-art"><div className="passport-card-art"><div className="passport-seal"><TreePine size={38}/></div><span>DIGITAL FOREST</span><b>EXPLORER<br/>PASSPORT</b><small>GROW · DISCOVER · CONNECT</small><div className="passport-art-leaf"><Leaf size={72}/></div></div></div>
    </section>

    <section className="product-preview section-pad"><div className="section-heading"><div><div className="eyebrow"><span/> NATURE-INSPIRED DISCOVERY</div><h2>From forest to <em>everyday.</em></h2></div><button className="text-link" onClick={() => navigate("products")}>Explore products <ArrowRight size={17}/></button></div><div className="preview-grid">{initialProducts.slice(0, 3).map(p => <div className="preview-card" key={p.id}><img src={p.image} alt={p.name}/><div><span>{p.category}</span><h3>{p.name}</h3><p>{p.price}</p></div></div>)}</div></section>
  </>;
}

function Forest({ stamps, addStamp }) {
  return <PageIntro eyebrow="EXPLORE · LEARN · CONNECT" title={<>A forest full of<br/><em>stories to discover.</em></>} description="Move through our curated experience zones and discover the plants, stories and knowledge that connect forests with wellbeing." image="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=90">
    <div className="zone-grid forest-zone-grid">{zones.map(z => <article className="zone-card" key={z.id}><div className="zone-image"><img src={z.image} alt={z.name}/><span className="zone-number">{z.id}</span></div><div className="zone-info"><span className="card-kicker">{z.type} · ZONE</span><h3>{z.name}</h3><p>{z.desc}</p><button className="btn btn-green btn-small" onClick={() => addStamp(z.id)}>{stamps.includes(z.id) ? <><Check size={15}/> Stamp collected</> : <>Collect zone stamp <ArrowRight size={15}/></>}</button></div></article>)}</div>
    <div className="knowledge-note"><Leaf/><div><b>Knowledge with care</b><p>Plant and traditional-knowledge content should be reviewed and approved by the project owner before publishing. This demo uses general introductory copy.</p></div></div>
  </PageIntro>;
}

function PageIntro({ eyebrow, title, description, image, children }) {
  return <><section className="page-hero" style={{backgroundImage:`linear-gradient(90deg, rgba(15,42,29,.92), rgba(15,42,29,.38)), url(${image})`}}><div className="eyebrow light"><span/>{eyebrow}</div><h1>{title}</h1><p>{description}</p></section><section className="section-pad page-content">{children}</section></>;
}

function Products({ products, category, setCategory, query, setQuery, saved, toggleSave }) {
  const categories = ["All", "Immunity", "Hair Care", "Daily Wellness"];
  return <PageIntro eyebrow="PRODUCT DISCOVERY" title={<>Nature-inspired<br/><em>everyday wellbeing.</em></>} description="Browse a curated catalogue of products and explore the stories, ingredients and botanical inspiration behind them." image="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1800&q=90">
    <div className="catalog-toolbar"><div className="filter-pills">{categories.map(c => <button key={c} onClick={() => setCategory(c)} className={category === c ? "filter-pill selected" : "filter-pill"}>{c}</button>)}</div><label className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..."/></label></div>
    {products.length ? <div className="product-grid">{products.map(p => <article className="product-card" key={p.id}><div className="product-image"><img src={p.image} alt={p.name}/><span>{p.tag}</span><button className={saved.includes(p.id) ? "save-btn saved" : "save-btn"} onClick={() => toggleSave(p.id)} aria-label="Save product"><Heart size={18} fill={saved.includes(p.id) ? "currentColor" : "none"}/></button></div><div className="product-info"><span className="card-kicker">{p.category}</span><h3>{p.name}</h3><p>{p.description}</p><div className="product-bottom"><b>{p.price}</b><button className="text-link" onClick={() => alert("Connect this action to the approved existing product URL.")}>View product <ArrowUpRight size={16}/></button></div></div></article>)}</div> : <div className="empty-state">No products match your search. Try another keyword.</div>}
    <p className="catalog-disclaimer">Demo catalogue: product names, descriptions, prices and images are sample content. Replace with client-approved product data and existing store URLs.</p>
  </PageIntro>;
}

function Passport({ visitor, stamps, saved, openRegister, openScan, navigate }) {
  if (!visitor) return <section className="empty-passport"><div className="empty-passport-icon"><TreePine size={42}/></div><div className="eyebrow"><span/> YOUR DIGITAL COMPANION</div><h1>Your forest journey<br/><em>starts here.</em></h1><p>Register to create your personal Digital Forest Passport, collect experience stamps and save products to revisit.</p><button className="btn btn-green" onClick={openRegister}>Create my passport <ArrowRight size={17}/></button></section>;
  return <section className="passport-page section-pad"><div className="eyebrow"><span/> YOUR DIGITAL COMPANION</div><div className="passport-header"><div><h1>Welcome to your<br/><em>forest journey.</em></h1><p>Your discoveries, collected in one place.</p></div><button className="btn btn-green" onClick={openScan}><ScanLine size={17}/> Scan a zone QR</button></div><div className="passport-dashboard"><div className="passport-main-card"><div className="passport-main-top"><span>DIGITAL FOREST · EXPLORER</span><TreePine size={25}/></div><div className="passport-big-seal"><Leaf size={42}/></div><div className="passport-holder"><small>THIS PASSPORT BELONGS TO</small><h2>{visitor.name}</h2><span>{visitor.city}</span></div><div className="passport-id"><span>PASSPORT ID</span><b>{visitor.id}</b></div><div className="passport-watermark"><TreePine size={140}/></div></div><div className="passport-stats"><div className="mini-stat"><span className="stat-icon"><Award/></span><div><b>{stamps.length} / 3</b><small>Stamps collected</small></div></div><div className="mini-stat"><span className="stat-icon"><Compass/></span><div><b>{Math.round(stamps.length/3*100)}%</b><small>Journey completed</small></div></div><div className="mini-stat"><span className="stat-icon"><Heart/></span><div><b>{saved.length}</b><small>Saved products</small></div></div><button className="btn btn-outline" onClick={() => navigate("forest")}>Explore more zones <ArrowRight size={16}/></button></div></div><div className="passport-lower"><div className="passport-panel"><div className="panel-heading"><div><span className="card-kicker">YOUR PROGRESS</span><h3>Experience stamps</h3></div><span className="progress-count">{stamps.length} of 3</span></div><div className="stamp-list">{zones.map(z => <div className="stamp-item" key={z.id}><div className={stamps.includes(z.id) ? "stamp-icon collected" : "stamp-icon"}>{stamps.includes(z.id) ? <Check/> : <TreePine/>}</div><div><b>{z.name}</b><small>{stamps.includes(z.id) ? "Collected · Well done!" : "Not explored yet"}</small></div></div>)}</div></div><div className="passport-panel"><div className="panel-heading"><div><span className="card-kicker">YOUR COLLECTION</span><h3>Saved products</h3></div><button className="text-link" onClick={() => navigate("products")}>Browse <ArrowRight size={15}/></button></div>{saved.length ? <p className="saved-count">{saved.length} product(s) saved in your collection.</p> : <div className="saved-empty"><ShoppingBag size={25}/><p>No saved products yet.</p><button className="text-link" onClick={() => navigate("products")}>Discover products <ArrowRight size={15}/></button></div>}</div></div><p className="demo-note">Demo passport: information is stored in this browser only. Production access, OTP verification and secure server-side storage must be implemented.</p></section>;
}

function RegisterModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({ name: "", mobile: "", city: "", consent: false });
  const [error, setError] = useState("");
  const update = e => setForm({ ...form, [e.target.name]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const submit = e => { e.preventDefault(); if (!/^[6-9]\d{9}$/.test(form.mobile)) return setError("Enter a valid 10-digit Indian mobile number."); if (!form.consent) return setError("Please provide consent to continue."); onSubmit(form); };
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><div className="modal"><button className="modal-close" onClick={onClose}><X/></button><div className="modal-icon"><TreePine/></div><div className="eyebrow"><span/> JOIN THE EXPERIENCE</div><h2>Create your <em>passport.</em></h2><p className="modal-subtitle">A few details to begin your Digital Forest journey.</p><form onSubmit={submit} className="register-form"><label>Full name<input name="name" value={form.name} onChange={update} required placeholder="Enter your name"/></label><label>Mobile number<input name="mobile" value={form.mobile} onChange={update} required inputMode="numeric" maxLength="10" placeholder="10-digit mobile number"/></label><label>City / District<input name="city" value={form.city} onChange={update} required placeholder="Enter your city or district"/></label><label className="consent-label"><input type="checkbox" name="consent" checked={form.consent} onChange={update}/> <span>I agree to the approved privacy notice and consent to registration for this experience. WhatsApp communication consent must be collected separately.</span></label>{error && <p className="form-error">{error}</p>}<button className="btn btn-green full-btn" type="submit">Create my passport <ArrowRight size={17}/></button></form><small className="modal-foot">This prototype stores demo data in your browser. Add approved privacy wording before launch.</small></div></div>;
}

function ScanModal({ onClose, onScan }) {
  const [selected, setSelected] = useState("01");
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><div className="modal scan-modal"><button className="modal-close" onClick={onClose}><X/></button><div className="modal-icon"><QrCode/></div><div className="eyebrow"><span/> ZONE CHECK-IN</div><h2>Collect a <em>stamp.</em></h2><p className="modal-subtitle">Choose a demo zone to simulate a successful QR scan. Connect a QR scanning library for production.</p><div className="scan-zone-list">{zones.map(z => <button key={z.id} className={selected === z.id ? "scan-zone selected" : "scan-zone"} onClick={() => setSelected(z.id)}><span>{z.id}</span><b>{z.name}</b>{selected === z.id && <Check size={18}/>}</button>)}</div><button className="btn btn-green full-btn" onClick={() => { onScan(selected); onClose(); }}>Confirm demo scan <ScanLine size={17}/></button></div></div>;
}

function Admin({ registrations, products, stamps, unlocked, unlock }) {
  const [password, setPassword] = useState("");
  if (!unlocked) return <section className="admin-login"><div className="modal-icon"><LockKeyhole/></div><div className="eyebrow"><span/> MANAGEMENT ACCESS</div><h1>Command <em>Centre.</em></h1><p>Enter the demo access code to view the sample dashboard.</p><form onSubmit={e => { e.preventDefault(); if (password === "forest123") unlock(); else alert("Demo code is forest123"); }}><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Demo access code"/><button className="btn btn-green">Open dashboard <ArrowRight size={16}/></button></form><small>Prototype only: replace with secure role-based authentication before deployment.</small></section>;
  const stats = [{label:"Registrations",value:registrations.length,icon:Users},{label:"Zone stamps",value:stamps.length,icon:Award},{label:"Products listed",value:products.length,icon:ShoppingBag},{label:"Districts captured",value:new Set(registrations.map(r => r.city)).size,icon:MapPin}];
  return <section className="admin-page section-pad"><div className="admin-title"><div><div className="eyebrow"><span/> MANAGEMENT OVERVIEW</div><h1>Command <em>Centre.</em></h1><p>Sample engagement overview for the Digital Forest Experience.</p></div><span className="admin-badge"><span/> DEMO DATA</span></div><div className="admin-stats">{stats.map(s => <div className="admin-stat" key={s.label}><span><s.icon/></span><small>{s.label}</small><b>{s.value}</b></div>)}</div><div className="admin-content-grid"><div className="admin-panel"><div className="panel-heading"><div><span className="card-kicker">RECENT ACTIVITY</span><h3>Visitor registrations</h3></div><Users size={20}/></div>{registrations.length ? <div className="table-wrap"><table><thead><tr><th>Visitor</th><th>Mobile</th><th>City / District</th></tr></thead><tbody>{registrations.map((r,i)=><tr key={r.id+i}><td>{r.name}</td><td>{r.mobile}</td><td>{r.city}</td></tr>)}</tbody></table></div> : <div className="admin-empty">No registrations in this browser yet. Register a visitor to see demo data here.</div>}</div><div className="admin-panel"><div className="panel-heading"><div><span className="card-kicker">EXPERIENCE ZONES</span><h3>Stamp activity</h3></div><BarChart3 size={20}/></div>{zones.map(z=><div className="zone-metric" key={z.id}><span>{z.name}</span><b>{stamps.includes(z.id) ? 1 : 0}</b><div className="metric-track"><i style={{width:stamps.includes(z.id)?"100%":"0%"}}/></div></div>)}</div></div><div className="admin-footnote">This dashboard reads local prototype data only. Production analytics, district reports, exports and verified conversion/revenue attribution require backend and website integrations.</div></section>;
}

function Footer({ navigate, openAdmin }) {
  return <footer className="footer"><div className="footer-main"><div className="footer-brand"><div className="brand"><span className="brand-mark"><TreePine size={25}/></span><span><b>DIGITAL FOREST</b><small>EXPERIENCE MELA</small></span></div><p>Discover the connection between forests, medicinal plants and a more mindful tomorrow.</p></div><div className="footer-links"><b>Explore</b><button onClick={() => navigate("forest")}>Experience zones</button><button onClick={() => navigate("products")}>Product discovery</button><button onClick={() => navigate("passport")}>Digital passport</button></div><div className="footer-links"><b>Experience</b><span>Nature & biodiversity</span><span>Medicinal plant stories</span><span>Plant-to-product journey</span></div><div className="footer-contact"><span className="footer-leaf"><Leaf/></span><b>Rooted in nature.<br/>Growing with knowledge.</b><small>Digital Forest Experience Platform</small></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Digital Forest Experience. All rights reserved.</span><button onClick={openAdmin}>Admin access <ArrowUpRight size={14}/></button><span>Made for a greener tomorrow <Leaf size={13}/></span></div></footer>;
}

export default App;