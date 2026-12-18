import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Search, Menu, X, MessageCircle, Instagram, Youtube, ArrowUpRight, Sparkles, ShoppingBag, Phone, ChevronRight } from 'lucide-react'
import './styles.css'

const PHONE = '919390682243'
const categories = ['All', 'Sarees', 'Dresses', 'Stitchings', 'Maggam Works', 'Saree Tassels', 'Tanjore Painting']

const products = [
  { id: 1, name: 'Festive Silk Saree', category: 'Sarees', tag: 'Customer favourite', price: 'Enquire for price', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85', desc: 'Rich colours for celebrations and special occasions.' },
  { id: 2, name: 'Traditional Designer Dress', category: 'Dresses', tag: 'New arrival', price: 'Enquire for price', image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e5?auto=format&fit=crop&w=900&q=85', desc: 'Elegant ethnic styles for your memorable moments.' },
  { id: 3, name: 'Custom Blouse Stitching', category: 'Stitchings', tag: 'Made to measure', price: 'Enquire for price', image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=85', desc: 'Personalised fit and finishing, tailored to your taste.' },
  { id: 4, name: 'Maggam Embroidery', category: 'Maggam Works', tag: 'Handcrafted', price: 'Enquire for price', image: 'https://images.unsplash.com/photo-1604881988758-f76ad2f7ea6e?auto=format&fit=crop&w=900&q=85', desc: 'Intricate embellishment that makes every blouse special.' },
  { id: 5, name: 'Decorative Saree Tassels', category: 'Saree Tassels', tag: 'Handmade detail', price: 'Enquire for price', image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85', desc: 'Beautiful finishing touches for your favourite sarees.' },
  { id: 6, name: 'Traditional Tanjore Art', category: 'Tanjore Painting', tag: 'Artisan craft', price: 'Enquire for price', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85', desc: 'Bring home the richness of traditional Indian artwork.' },
]

function whatsappLink(product = '') {
  const message = product
    ? `Hello Vastraa Collections! I am interested in "${product}". Please share details, designs and pricing.`
    : 'Hello Vastraa Collections! I would like to know more about your collections.'
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`
}

function App() {
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const filtered = useMemo(() => products.filter(p =>
    (active === 'All' || p.category === active) &&
    `${p.name} ${p.category} ${p.desc}`.toLowerCase().includes(query.toLowerCase())
  ), [active, query])

  const goToCatalog = (category = 'All') => {
    setActive(category)
    setMenuOpen(false)
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="site-shell">
      <div className="announcement">A little tradition, a lot of elegance <span>✦</span> Made with care at Vastraa</div>
      <header className="header">
        <a className="brand" href="#home" aria-label="Vastraa Collections home">
          <span className="brand-mark">V</span>
          <span className="brand-name">Vastraa<small>COLLECTIONS</small></span>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="header-cta" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp us</a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={15}/> TRADITION, REIMAGINED</div>
            <h1>Wear your story.<br/><em>Celebrate</em> your style.</h1>
            <p>Discover beautiful sarees, thoughtfully crafted designs and traditional artistry — curated with love by Vastraa Collections.</p>
            <div className="hero-actions">
              <button className="btn btn-gold" onClick={() => goToCatalog()}>Explore collections <ArrowUpRight size={17}/></button>
              <a className="btn btn-outline" href={whatsappLink()} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
            </div>
            <div className="hero-note"><span className="note-line"/> Timeless Indian craftsmanship</div>
          </div>
          <div className="hero-art">
            <div className="hero-image-wrap"><img src={`${import.meta.env.BASE_URL}vastraa-banner.webp`} alt="Vastraa Collections — sarees, dresses, stitching, Maggam works, tassels and Tanjore painting"/></div>
            <div className="hero-stamp">CRAFTED<br/><b>WITH LOVE</b><span>✦</span></div>
          </div>
        </section>

        <section className="trust-strip">
          <div><span>✦</span> Personalised service</div><div><span>✦</span> Traditional craftsmanship</div><div><span>✦</span> Made for your moments</div>
        </section>

        <section className="collections section" id="collections">
          <div className="section-heading">
            <div><div className="eyebrow dark"><span>✦</span> FIND YOUR FAVOURITE</div><h2>Explore our <em>collections</em></h2></div>
            <p>From everyday elegance to occasion-ready details, find something that feels uniquely yours.</p>
          </div>
          <div className="category-row">
            {categories.map(c => <button key={c} className={active === c ? 'category-pill selected' : 'category-pill'} onClick={() => setActive(c)}>{c}</button>)}
          </div>
          <div className="search-box"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search sarees, stitching, embroidery..." aria-label="Search collections"/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={16}/></button>}</div>
          <div className="product-grid">
            {filtered.map((p, i) => <article className="product-card" key={p.id}>
              <div className="product-image"><img src={p.image} alt={p.name} loading="lazy"/><span className="product-tag">{p.tag}</span><button className="quick-enquire" onClick={() => window.open(whatsappLink(p.name), '_blank', 'noopener,noreferrer')} aria-label={`Enquire about ${p.name}`}><ArrowUpRight size={18}/></button></div>
              <div className="product-info"><div className="product-category">{p.category}</div><h3>{p.name}</h3><p>{p.desc}</p><div className="product-bottom"><span>{p.price}</span><a href={whatsappLink(p.name)} target="_blank" rel="noreferrer">Enquire <ChevronRight size={15}/></a></div></div>
            </article>)}
          </div>
          {filtered.length === 0 && <div className="empty-state">No matching items found. Try another search or category.</div>}
          <div className="catalog-note">Our catalogue is growing. Contact us on WhatsApp for current designs, availability and pricing.</div>
        </section>

        <section className="story section" id="about">
          <div className="story-ornament">V</div>
          <div className="story-copy"><div className="eyebrow"><span>✦</span> THE VASTRAA TOUCH</div><h2>Details that make<br/><em>every moment</em> special.</h2><p>At Vastraa Collections, we celebrate the beauty of Indian tradition through expressive fabrics, careful stitching and intricate handcrafted details. Tell us what you have in mind — let's create something you'll love wearing and sharing.</p><a className="text-link" href={whatsappLink()} target="_blank" rel="noreferrer">Let's talk about your idea <ArrowUpRight size={17}/></a></div>
          <div className="story-side"><div className="story-quote">“Elegance is in the details.”</div><span>VASTRAA COLLECTIONS</span></div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-card"><div className="eyebrow"><span>✦</span> WE'D LOVE TO HEAR FROM YOU</div><h2>Let's find your <em>perfect piece.</em></h2><p>Have a design in mind or want to know more about a collection? Send us a message.</p><a className="btn btn-gold" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Chat on WhatsApp</a><a className="phone-link" href="tel:+919390682243"><Phone size={16}/> +91 93906 82243</a></div>
          <div className="social-panel"><h3>Follow the craft</h3><p>See more designs, updates and inspiration.</p><a href="https://www.instagram.com/vastraa_collections1/" target="_blank" rel="noreferrer"><Instagram/> Instagram <span>@vastraa_collections1</span><ArrowUpRight size={16}/></a><a href="https://www.youtube.com/@vastraa_collections1" target="_blank" rel="noreferrer"><Youtube/> YouTube <span>Vastraa Collections</span><ArrowUpRight size={16}/></a></div>
        </section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">V</span><span className="brand-name">Vastraa<small>COLLECTIONS</small></span></a><span>© {new Date().getFullYear()} Vastraa Collections. Made with care.</span><a href="#home">Back to top ↑</a></footer>
      <a className="floating-whatsapp" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat with Vastraa on WhatsApp"><MessageCircle size={23}/></a>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
