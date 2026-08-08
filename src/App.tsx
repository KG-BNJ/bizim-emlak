import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  business,
  kindLabel,
  listings,
  services,
  typeLabel,
  type Listing,
  type ListingType,
} from './data/business'

const navLinks = [
  { href: '#portfoy', label: 'Portföy' },
  { href: '#hizmetler', label: 'Hizmetler' },
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#iletisim', label: 'İletişim' },
]

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container">
        <a href="#ust" className="brand" onClick={close}>
          <span className="brand-name">{business.name}</span>
          <span className="brand-place">Gelibolu</span>
        </a>

        <nav className="nav" aria-label="Ana menü">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="btn btn-primary header-cta" href={business.phoneHref}>
          Ara
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>
      </div>

      <div className={`mobile-nav${open ? ' is-open' : ''}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={close}>
            {link.label}
          </a>
        ))}
        <a className="btn btn-dark" href={business.phoneHref} onClick={close}>
          {business.phone}
        </a>
      </div>
    </header>
  )
}

function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="hero" id="ust">
      <div className="hero-media" aria-hidden="true" />
      {!reduce ? (
        <>
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-glow hero-glow--secondary" aria-hidden="true" />
        </>
      ) : null}

      <div className="hero-content">
        <motion.h1
          className="hero-brand"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          Bizim
          <span>Emlak</span>
        </motion.h1>

        <motion.p
          className="hero-copy"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {business.tagline}
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <a className="btn btn-primary" href="#portfoy">
            Portföyü incele
          </a>
          <a
            className="btn btn-ghost"
            href={business.sahibindenUrl}
            target="_blank"
            rel="noreferrer"
          >
            Sahibinden mağaza
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function ListingCard({ listing, index }: { listing: Listing; index: number }) {
  const reduce = useReducedMotion()

  return (
    <motion.a
      className="listing"
      href={business.sahibindenUrl}
      target="_blank"
      rel="noreferrer"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="listing-media">
        <img src={listing.image} alt={listing.title} loading="lazy" />
        <span className="listing-badge">{typeLabel[listing.type]}</span>
      </div>
      <div className="listing-body">
        <div className="listing-meta">
          <span>{kindLabel[listing.kind]}</span>
          <span>{listing.neighborhood}</span>
          {listing.rooms ? <span>{listing.rooms}</span> : null}
          <span>{listing.area}</span>
        </div>
        <h3>{listing.title}</h3>
        <p className="listing-price">{listing.price}</p>
      </div>
    </motion.a>
  )
}

function Portfolio() {
  const [filter, setFilter] = useState<'all' | ListingType>('all')
  const filtered =
    filter === 'all' ? listings : listings.filter((item) => item.type === filter)

  return (
    <section className="section" id="portfoy">
      <div className="container">
        <div className="section-head">
          <h2>Seçili portföy</h2>
          <p>
            Gelibolu ve çevresinden örnek ilanlar. Güncel tüm portföy için
            sahibinden mağazamızı ziyaret edin.
          </p>
        </div>

        <div className="listings-toolbar" role="tablist" aria-label="İlan filtresi">
          {(
            [
              ['all', 'Tümü'],
              ['satilik', 'Satılık'],
              ['kiralik', 'Kiralık'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={filter === value}
              className={`filter-chip${filter === value ? ' is-active' : ''}`}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="listings-grid">
          {filtered.map((listing, index) => (
            <ListingCard key={listing.id} listing={listing} index={index} />
          ))}
        </div>

        <div className="listings-note">
          <p>
            Fiyatlar bilgilendirme amaçlıdır; güncel ilanlar ve fotoğraflar için
            sahibinden.com mağazamıza bakın.
          </p>
          <a
            className="btn btn-dark"
            href={business.sahibindenUrl}
            target="_blank"
            rel="noreferrer"
          >
            Tüm ilanları gör
          </a>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const reduce = useReducedMotion()

  return (
    <section className="section" id="hizmetler">
      <div className="container">
        <div className="section-head">
          <h2>Nasıl yardımcı oluruz?</h2>
          <p>Alım, satım ve kiralamada baştan sona yanınızdayız.</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              className="service-item"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about" id="hakkimizda">
      <div className="container about-layout">
        <div className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=80"
            alt="Gelibolu’da gayrimenkul danışmanlığı"
            loading="lazy"
          />
        </div>
        <div className="about-copy">
          <h2>Yerel bilgi, net süreç</h2>
          <p>{business.description}</p>
          <ul className="about-points">
            <li>Gelibolu mahallelerini ve piyasa dinamiklerini yakından takip ederiz.</li>
            <li>İlan, görüşme ve sözleşme adımlarında şeffaf ilerleriz.</li>
            <li>Hem alıcı hem satıcı için doğru eşleşmeye odaklanırız.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section contact" id="iletisim">
      <div className="container">
        <div className="section-head">
          <h2>İletişime geçin</h2>
          <p>Portföyümüz veya danışmanlık için bizi arayın, yazın veya ofise uğrayın.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-list">
            <div className="contact-item">
              <span>Telefon</span>
              <a href={business.phoneHref}>{business.phone}</a>
            </div>
            <div className="contact-item">
              <span>E-posta</span>
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </div>
            <div className="contact-item">
              <span>Adres</span>
              <p>{business.address}</p>
            </div>
            <div className="contact-item">
              <span>Çalışma saatleri</span>
              <p>{business.hours}</p>
            </div>
          </div>

          <div className="contact-actions">
            <a className="btn btn-primary" href={business.phoneHref}>
              Hemen ara
            </a>
            <a
              className="btn btn-ghost"
              href={business.whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a
              className="btn btn-ghost"
              href={business.sahibindenUrl}
              target="_blank"
              rel="noreferrer"
            >
              Sahibinden
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          <strong>{business.fullName}</strong> · Gelibolu / Çanakkale
        </p>
        <p>© {new Date().getFullYear()} Tüm hakları saklıdır.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
