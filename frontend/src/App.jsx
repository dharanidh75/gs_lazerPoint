import { useState } from 'react'
import './App.css'
import logoImg from './assets/logo.jpg'

// Inline SVG Icons for optimal performance and zero external dependencies
const Icons = {
  LaserSpark: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
      <circle cx="12" cy="12" r="3" fill="currentColor"/>
    </svg>
  ),
  Diamond: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h12l4 7-10 11L2 10l4-7z"/>
      <path d="M2 10h20M7 3l5 7 5-7M7 10l5 11 5-11"/>
    </svg>
  ),
  Welding: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      <path d="m9 15 2 2"/>
    </svg>
  ),
  LaserCut: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3"/>
      <circle cx="6" cy="18" r="3"/>
      <line x1="20" y1="4" x2="8.12" y2="15.88"/>
      <line x1="14.47" y1="14.48" x2="20" y2="20"/>
      <line x1="8.12" y1="8.12" x2="12" y2="12"/>
    </svg>
  ),
  Hallmark: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>
  ),
  GemSetting: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/>
    </svg>
  ),
  AntiqueRestore: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
      <path d="M21 3v5h-5"/>
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
      <path d="M8 16H3v5"/>
    </svg>
  ),
  Check: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  XCircle: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="15" y1="9" x2="9" y2="15"/>
      <line x1="9" y1="9" x2="15" y2="15"/>
    </svg>
  ),
  Phone: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  WhatsApp: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.78 14.12c-.24.68-1.4 1.26-1.95 1.34-.51.08-1.18.11-3.39-.77-2.82-1.12-4.63-3.99-4.77-4.18-.14-.19-1.14-1.52-1.14-2.9 0-1.38.72-2.06.98-2.34.25-.28.56-.35.75-.35.19 0 .38 0 .54.01.17.01.41-.07.64.48.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.58.17.28.74 1.22 1.58 1.97 1.09.97 2.01 1.27 2.3 1.41.28.14.45.12.62-.07.17-.19.72-.84.91-1.13.19-.28.38-.24.64-.14.26.09 1.66.78 1.95.92.28.14.48.22.55.33.07.12.07.7-.17 1.38z"/>
    </svg>
  ),
  Mail: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  ),
  MapPin: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Clock: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  ArrowRight: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  ),
  ShieldCheck: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>
  ),
  ZeroLoss: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 6v12M17 12H7"/>
    </svg>
  ),
  Menu: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="12" x2="21" y2="12"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  ),
  Close: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  )
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeMetalTab, setActiveMetalTab] = useState('gold')
  
  // Interactive Service Estimator state
  const [calcMetal, setCalcMetal] = useState('gold')
  const [calcService, setCalcService] = useState('welding')
  const [calcUrgency, setCalcUrgency] = useState('express')
  const [itemCount, setItemCount] = useState(1)

  // Contact Form state
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    metal: 'Gold 22K (916)',
    service: 'Precision Laser Welding',
    message: ''
  })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Core Services List (5 Specialized Services)
  const services = [
    {
      id: '01',
      title: 'Precision Laser Welding & Micro-Repair',
      icon: <Icons.Welding />,
      accent: 'gold',
      summary: 'Seamless molecular-level joining and repair of gold and silver jewelry with pinpoint accuracy and zero torch flame.',
      features: [
        'Safe repair right beside heat-sensitive emeralds, pearls & opals',
        'Invisible chain link repair, hollow bangle fixing & earring post welding',
        'Porosity filling & casting flaw correction with identical karat alloy wire',
        'Ring re-sizing up to 3 sizes without dismounting precious centre stones'
      ],
      metals: ['24K Pure Gold', '22K (916) Gold', '18K White & Rose', '925 Sterling Silver'],
      turnaround: '15 – 30 Mins (While You Wait)'
    },
    {
      id: '02',
      title: 'CNC Laser Sheet Cutting & Profiling',
      icon: <Icons.LaserCut />,
      accent: 'green',
      summary: 'High-speed computerized laser cutting of intricate jali motifs, customized name pendants, and designer sheet contours.',
      features: [
        'Microscopic kerf width of 0.05mm for mirror-smooth edge finish',
        'Personalized nameplates, Arabic calligraphy & spiritual temple symbols',
        'Zero mechanical stress or bending distortion on delicate 0.2mm - 2.5mm sheets',
        'Minimal metal dust collection with 99.8% recovery efficiency'
      ],
      metals: ['Gold Sheet (18K, 22K)', 'Silver Sheet (925, 999)', 'Custom Alloys'],
      turnaround: 'Same Day / 3 Hours'
    },
    {
      id: '03',
      title: 'Micro-Hallmarking & Deep Laser Engraving',
      icon: <Icons.Hallmark />,
      accent: 'gold',
      summary: 'Ultra-crisp, government-compliant hallmarking, high-resolution logos, fingerprints, and deep 3D relief marking.',
      features: [
        'BIS Hallmark stamp, HUID 6-digit laser marking & purity verification',
        'Inside & outside ring engraving: romantic dates, cursive scripts & fingerprints',
        'Serial numbering & micro QR/matrix codes for jewelry inventory tracking',
        'Deep 3D laser engraving for coin dies, antique seal rings & pooja plaques'
      ],
      metals: ['All Gold Karats', 'Sterling Silver 925', 'Platinum & Brass Samples'],
      turnaround: '10 – 20 Mins Express'
    },
    {
      id: '04',
      title: 'Diamond & Gemstone Claw Re-tipping & Setting',
      icon: <Icons.GemSetting />,
      accent: 'green',
      summary: 'Pinpoint laser micro-cladding to reinforce worn-out prongs and set precious stones without thermal risk.',
      features: [
        'Reinforce fragile claws directly adjacent to diamonds without stone removal',
        'Zero thermal bleed prevents thermal fracture in ruby, sapphire & emeralds',
        'Bezel wire reconstruction and channel setting groove micro-building',
        'Enhanced diamond security with high-tensile metallurgical bonding'
      ],
      metals: ['Gold 18K/22K Prongs', 'Platinum Mounts', 'Silver Claw Clusters'],
      turnaround: '30 – 45 Mins'
    },
    {
      id: '05',
      title: 'Antique Heirloom & Silverware Laser Restoration',
      icon: <Icons.AntiqueRestore />,
      accent: 'gold',
      summary: 'Master restoration of heritage heirloom ornaments, temple jewelry, silverware, and vintage filigree crafts.',
      features: [
        'Preserves historical antique patina without acid stripping or fire-scale',
        'Restoration of antique silver pooja sets, kalash, idols & silver cutlery',
        'Delicate filigree wire re-attachment with microscopic laser micro-pulses',
        'Zero weight loss guarantee on sacred ancestral family treasures'
      ],
      metals: ['Heritage Antique Gold', 'Pure 999 Silver', '925 Temple Silver'],
      turnaround: '24 – 48 Hours Careful Craft'
    }
  ]

  // Handle Form Submit
  const handleFormSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setFormSubmitted(true)
      // Reset form
      setContactForm({
        name: '',
        phone: '',
        email: '',
        metal: 'Gold 22K (916)',
        service: 'Precision Laser Welding',
        message: ''
      })
    }, 800)
  }

  // Pre-fill contact form when clicking "Inquire for this service"
  const selectServiceForInquiry = (serviceTitle) => {
    setContactForm((prev) => ({
      ...prev,
      service: serviceTitle
    }))
    const contactElem = document.getElementById('contact')
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Calculate quick estimate label
  const getCalculatedEstimate = () => {
    let baseTime = '20 - 30 Mins'
    let priceNote = 'Starts at standard bench rate per point'

    if (calcService === 'welding') {
      baseTime = calcUrgency === 'express' ? '15 - 20 Mins (Instant)' : 'Same Day'
      priceNote = `Estimated ₹150 - ₹350 per spot weld (${itemCount} item(s))`
    } else if (calcService === 'cutting') {
      baseTime = calcUrgency === 'express' ? '2 - 3 Hours' : 'Within 24 Hours'
      priceNote = `Precision CNC profiling based on sheet thickness & vector detail`
    } else if (calcService === 'engraving') {
      baseTime = calcUrgency === 'express' ? '15 Mins' : 'Same Day'
      priceNote = `Starting ₹100 - ₹250 per inscription / HUID stamp`
    } else if (calcService === 'gemsetting') {
      baseTime = '45 - 60 Mins'
      priceNote = `Specialized cold-pulse cladding per claw/prong`
    } else if (calcService === 'antique') {
      baseTime = '24 - 48 Hours'
      priceNote = `Custom valuation based on heirloom detail & alloy purity`
    }

    return { baseTime, priceNote }
  }

  const estimate = getCalculatedEstimate()

  return (
    <div className="gs-landing-wrapper">
      {/* ================= HEADER / NAVBAR ================= */}
      <header className="navbar">
        <div className="container navbar-container">
          <a href="#" className="brand-link">
            <div className="logo-wrapper">
              <img src={logoImg} alt="GS Lazer Point Logo" className="brand-logo-img" />
            </div>
            <div className="brand-text-block">
              <div className="brand-name">
                <span className="gold">GS</span>
                <span>LAZER</span>
                <span className="point">POINT</span>
              </div>
              <span className="brand-tagline">Gold & Silver Precision Services</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav>
            <ul className="nav-menu">
              <li><a href="#about" className="nav-link">About Us</a></li>
              <li><a href="#services" className="nav-link">Services</a></li>
              <li><a href="#metal-focus" className="nav-link">Gold & Silver</a></li>
              <li><a href="#why-laser" className="nav-link">Why Laser</a></li>
              <li><a href="#estimator" className="nav-link">Quick Estimate</a></li>
              <li><a href="#contact" className="nav-link">Contact</a></li>
            </ul>
          </nav>

          <div className="nav-actions">
            <a href="tel:+919845012345" className="btn-nav-call">
              <Icons.Phone />
              <span>+91 98450 12345</span>
            </a>
            <a href="#contact" className="btn-primary">
              Book Service
            </a>
            <button 
              className="mobile-menu-btn" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <Icons.Close /> : <Icons.Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-drawer">
            <a href="#about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>About Us</a>
            <a href="#services" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="#metal-focus" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Gold & Silver</a>
            <a href="#why-laser" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Why Laser</a>
            <a href="#estimator" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Quick Estimate</a>
            <a href="#contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Contact Details</a>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
              <a href="tel:+919845012345" className="btn-secondary" style={{ justifyContent: 'center' }}>
                <Icons.Phone /> Call Workshop
              </a>
              <a href="#contact" className="btn-primary" onClick={() => setMobileMenuOpen(false)}>
                Book An Appointment
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ================= HERO SECTION ================= */}
        <section className="hero-section">
          <div className="hero-glow-bg"></div>
          <div className="container hero-grid">
            <div className="hero-text-content">
              <div className="hero-badge-pill">
                <span className="pulsing-dot"></span>
                <span>Next-Gen Micro-Laser Technology</span>
              </div>

              <h1 className="hero-title">
                Precision <span className="text-gold-gradient">Gold & Silver</span> Laser Craftsmanship
              </h1>

              <p className="hero-description">
                Welcome to <strong>GS Lazer Point</strong>. We provide state-of-the-art micro-laser welding, 
                CNC sheet cutting, high-definition hallmarking, and diamond setting for jewelers, goldsmiths, 
                silversmiths, and bespoke jewelry enthusiasts — with <strong>zero heat damage</strong>, 
                <strong> zero weight loss</strong>, and microscopic perfection.
              </p>

              <div className="hero-cta-group">
                <a href="#services" className="btn-primary">
                  <span>Explore 5 Core Services</span>
                  <Icons.ArrowRight />
                </a>
                <a 
                  href="https://wa.me/919845012345?text=Hello%20GS%20Lazer%20Point,%20I%20need%20a%20laser%20service%20inquiry%20for%20my%20gold/silver%20jewelry." 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-gold"
                >
                  <Icons.WhatsApp />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>

              {/* Live Statistics */}
              <div className="hero-stats-row">
                <div className="stat-item">
                  <span className="stat-value green">0.01 mm</span>
                  <span className="stat-label">Micro-Spot Precision</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">100%</span>
                  <span className="stat-label">Gemstone Safe</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value green">&lt; 15 Mins</span>
                  <span className="stat-label">Express Turnaround</span>
                </div>
              </div>
            </div>

            {/* Hero Showcase Card */}
            <div className="hero-visual-card">
              <div className="hero-laser-scanner"></div>

              {/* Floating badges */}
              <div className="floating-badge badge-top-left animate-float">
                <div className="badge-icon gold">
                  <Icons.Diamond />
                </div>
                <div>
                  <div className="badge-text-title">Stone Safe Repair</div>
                  <div className="badge-text-sub">No gem removal required</div>
                </div>
              </div>

              <div className="floating-badge badge-bottom-right animate-float" style={{ animationDelay: '1.5s' }}>
                <div className="badge-icon green">
                  <Icons.ShieldCheck />
                </div>
                <div>
                  <div className="badge-text-title">Zero Metal Loss</div>
                  <div className="badge-text-sub">100% Purity preservation</div>
                </div>
              </div>

              {/* Main Logo Graphic */}
              <div className="hero-logo-frame">
                <img src={logoImg} alt="GS Laser Point Emblem" className="hero-logo-img" />
                <div className="laser-spark-overlay">
                  <div className="spark-core"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ABOUT THE COMPANY ================= */}
        <section id="about" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">
                <Icons.Diamond /> About GS Lazer Point
              </span>
              <h2 className="section-title">
                Redefining Precious Metal Work with Laser Excellence
              </h2>
              <p className="section-subtitle">
                Where age-old goldsmith heritage meets ultra-modern pulsed fiber-laser engineering.
              </p>
            </div>

            <div className="about-grid">
              <div className="about-text-content">
                <p className="about-paragraph">
                  Founded with a vision to eliminate the limitations of traditional jeweler torches, 
                  <strong> GS Lazer Point</strong> is a premier specialized laser service center dedicated 
                  exclusively to <strong>Gold and Silver craftsmanship</strong>.
                </p>
                <p className="about-paragraph">
                  Traditional gas torches generate wide heat-affected zones that melt delicate solder joints, 
                  crack heat-sensitive gemstones like emeralds and pearls, and produce unwanted fire-scale. 
                  Our advanced pulsed Nd:YAG and fiber laser stations focus high-energy photons into a microscopic 
                  <strong> 0.01 mm focal spot</strong> — fusing gold and silver molecules in milliseconds 
                  without heating the adjacent piece.
                </p>

                {/* 4 Core Pillars */}
                <div className="about-features-list">
                  <div className="about-feature-box">
                    <div className="about-icon-circle gold">
                      <Icons.Diamond />
                    </div>
                    <div className="about-box-title">Stone & Pearl Safe</div>
                    <div className="about-box-desc">
                      Weld claws, bezels, and hollow mountings directly beside fragile emeralds, opals, and pearls without dismounting.
                    </div>
                  </div>

                  <div className="about-feature-box">
                    <div className="about-icon-circle">
                      <Icons.ZeroLoss />
                    </div>
                    <div className="about-box-title">Zero Weight Loss</div>
                    <div className="about-box-desc">
                      Unlike filing and abrasive polishing, laser micro-welding deposits matching alloy with zero gold or silver wastage.
                    </div>
                  </div>

                  <div className="about-feature-box">
                    <div className="about-icon-circle">
                      <Icons.ShieldCheck />
                    </div>
                    <div className="about-box-title">Purity & Karat Integrity</div>
                    <div className="about-box-desc">
                      Filler wires match exact 22K (916), 18K (750), or 925 silver purities to ensure BIS hallmark pass standards.
                    </div>
                  </div>

                  <div className="about-feature-box">
                    <div className="about-icon-circle gold">
                      <Icons.Clock />
                    </div>
                    <div className="about-box-title">Same-Day Express Service</div>
                    <div className="about-box-desc">
                      Walk-in while-you-wait repairs for retail customers and high-volume batch processing for wholesale jewelers.
                    </div>
                  </div>
                </div>
              </div>

              {/* Right highlight cards */}
              <div className="about-cards-column">
                <div className="about-highlight-card">
                  <div className="highlight-card-header">
                    <span className="text-gold-gradient" style={{ fontSize: '1.4rem' }}>★</span>
                    <h3 className="highlight-title">Gold Laser Specialization (24K / 22K / 18K)</h3>
                  </div>
                  <p className="highlight-desc">
                    Gold has high thermal reflectivity. Our tuned beam frequency delivers flawless penetration depth 
                    on Yellow Gold, White Gold, and Rose Gold without discoloration or brittle seam lines.
                  </p>
                </div>

                <div className="about-highlight-card green-accent">
                  <div className="highlight-card-header">
                    <span className="text-green-neon" style={{ fontSize: '1.4rem' }}>★</span>
                    <h3 className="highlight-title">Silver Laser Specialization (925 / 999 Pure)</h3>
                  </div>
                  <p className="highlight-desc">
                    Silver is notorious for heat dissipation. Our high-peak-power pulse shaping controls silver porosity, 
                    creating rock-solid welds on sterling silver chains, heavy kadas, antique pooja vessels, and anklets.
                  </p>
                </div>

                <div className="about-highlight-card">
                  <div className="highlight-card-header">
                    <span className="text-gold-gradient" style={{ fontSize: '1.4rem' }}>★</span>
                    <h3 className="highlight-title">Master Goldsmith Experience</h3>
                  </div>
                  <p className="highlight-desc">
                    Our laser technicians are seasoned master jewelers who understand metal flow, structural tension, 
                    and aesthetic symmetry, ensuring finished pieces look as pristine as brand-new showroom stock.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SERVICES SECTION (5 CORE SERVICES) ================= */}
        <section id="services" className="section services-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">
                <Icons.LaserSpark /> Specialized Capabilities
              </span>
              <h2 className="section-title">
                Our 5 Core <span className="text-gold-gradient">Laser Services</span>
              </h2>
              <p className="section-subtitle">
                Engineered for maximum tensile strength, invisible aesthetic finish, and zero metal compromise.
              </p>
            </div>

            <div className="services-grid">
              {services.map((svc) => (
                <div 
                  key={svc.id} 
                  className={`service-card ${svc.accent === 'green' ? 'green-accent' : ''}`}
                >
                  <div className="service-card-top">
                    <div className="service-icon-box">
                      {svc.icon}
                    </div>
                    <span className="service-number">{svc.id}</span>
                  </div>

                  <h3 className="service-title">{svc.title}</h3>
                  <p className="service-summary">{svc.summary}</p>

                  <ul className="service-features-list">
                    {svc.features.map((feat, idx) => (
                      <li key={idx} className="service-feature-item">
                        <Icons.Check />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="service-card-meta">
                    <div className="service-tags-row">
                      {svc.metals.map((metal, mIdx) => (
                        <span 
                          key={mIdx} 
                          className={`tag-badge ${metal.includes('Gold') ? 'gold-tag' : 'silver-tag'}`}
                        >
                          {metal}
                        </span>
                      ))}
                    </div>

                    <div className="service-footer-action">
                      <span className="service-eta">
                        <Icons.Clock /> {svc.turnaround}
                      </span>
                      <button 
                        type="button" 
                        className="btn-service-inquire"
                        onClick={() => selectServiceForInquiry(svc.title)}
                      >
                        <span>Book Service</span>
                        <Icons.ArrowRight />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= METAL SPOTLIGHT: GOLD VS SILVER ================= */}
        <section id="metal-focus" className="section metal-spotlight-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">
                <Icons.LaserSpark /> Metallurgy & Precision
              </span>
              <h2 className="section-title">
                Laser Dynamics: Gold vs Silver
              </h2>
              <p className="section-subtitle">
                Gold and silver react uniquely to laser wavelengths. Here is how our specialized calibration guarantees perfection.
              </p>
            </div>

            {/* Tab Buttons */}
            <div className="metal-tabs">
              <button 
                type="button" 
                className={`metal-tab-btn ${activeMetalTab === 'gold' ? 'active gold-active' : ''}`}
                onClick={() => setActiveMetalTab('gold')}
              >
                <span>🟡 Gold Laser Processing (24K / 22K / 18K)</span>
              </button>
              <button 
                type="button" 
                className={`metal-tab-btn ${activeMetalTab === 'silver' ? 'active silver-active' : ''}`}
                onClick={() => setActiveMetalTab('silver')}
              >
                <span>⚪ Silver Laser Processing (925 / 999 Pure)</span>
              </button>
            </div>

            {/* Tab Content */}
            <div className="metal-content-card">
              {activeMetalTab === 'gold' ? (
                <>
                  <div className="metal-info-col">
                    <h3 className="text-gold-gradient">Gold Laser Engineering</h3>
                    <p>
                      Gold’s high electrical conductivity and reflective yellow spectrum require synchronized laser pulse duration. 
                      Our pulsed laser system creates an instantaneous microscopic melt pool, seamlessly blending 
                      yellow gold, 18K white gold, or rose gold alloys without altering the gold’s Karat value.
                    </p>
                    <div className="metal-specs-grid">
                      <div className="spec-box">
                        <div className="label">Applicable Karats</div>
                        <div className="val">24K, 22K (916), 18K, 14K</div>
                      </div>
                      <div className="spec-box">
                        <div className="label">Thermal Radius</div>
                        <div className="val">&lt; 0.1 mm Spot Focus</div>
                      </div>
                      <div className="spec-box">
                        <div className="label">Joint Tensile Strength</div>
                        <div className="val">Identical to Parent Metal</div>
                      </div>
                      <div className="spec-box">
                        <div className="label">Surface Finish</div>
                        <div className="val">Zero Fire-scale, Mirror Buff</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="about-highlight-card" style={{ borderColor: 'rgba(217, 119, 6, 0.3)' }}>
                      <h4 style={{ color: 'var(--text-primary)', fontSize: '1.2rem', marginBottom: '12px' }}>
                        Gold Services Include:
                      </h4>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <li className="service-feature-item">
                          <Icons.Check />
                          <span>Hollow thushi and mangalsutra chain link laser reconstruction</span>
                        </li>
                        <li className="service-feature-item">
                          <Icons.Check />
                          <span>Bangle sizing and hinge pin laser reinforcement</span>
                        </li>
                        <li className="service-feature-item">
                          <Icons.Check />
                          <span>Laser repair of gold coin bezels and temple nakshi ornaments</span>
                        </li>
                        <li className="service-feature-item">
                          <Icons.Check />
                          <span>Laser welding of delicate antique kundan and meenakari frames</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="metal-info-col">
                    <h3 className="text-gold-gradient">Silver Laser Engineering</h3>
                    <p>
                      Silver is one of the most reflective metals on earth and conducts heat away rapidly. 
                      Traditional torch soldering often results in blackened silver and weakened seams. 
                      Our specialized high-peak-power pulse bursts penetrate the surface oxide immediately, 
                      yielding clean, dense, non-porous welds on sterling silver and pure silver articles.
                    </p>
                    <div className="metal-specs-grid">
                      <div className="spec-box">
                        <div className="label">Applicable Purities</div>
                        <div className="val">925 Sterling, 999 Pure Silver</div>
                      </div>
                      <div className="spec-box">
                        <div className="label">Porosity Control</div>
                        <div className="val">100% Inert Argon Shielded</div>
                      </div>
                      <div className="spec-box">
                        <div className="label">Discoloration</div>
                        <div className="val">Zero Tarnish / No Blackening</div>
                      </div>
                      <div className="spec-box">
                        <div className="label">Strength</div>
                        <div className="val">High Durability on Anklets</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="about-highlight-card green-accent" style={{ borderColor: 'rgba(16, 185, 129, 0.3)' }}>
                      <h4 style={{ color: 'var(--text-primary)', fontSize: '1.2rem', marginBottom: '12px' }}>
                        Silver Services Include:
                      </h4>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <li className="service-feature-item">
                          <Icons.Check />
                          <span>Heavy silver kolusu (anklet) & payal link micro-welding</span>
                        </li>
                        <li className="service-feature-item">
                          <Icons.Check />
                          <span>Restoration of silver pooja lamps (vilakku), kalash & silver plates</span>
                        </li>
                        <li className="service-feature-item">
                          <Icons.Check />
                          <span>CNC laser cutting of custom silver name pendants & designer coins</span>
                        </li>
                        <li className="service-feature-item">
                          <Icons.Check />
                          <span>Laser repair of antique oxidised silver jewelry without altering patina</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* ================= WHY LASER VS TRADITIONAL TORCH ================= */}
        <section id="why-laser" className="section comparison-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">
                <Icons.LaserSpark /> The Technical Edge
              </span>
              <h2 className="section-title">
                Why Choose <span className="text-green-neon">GS Laser</span> Over Traditional Torch?
              </h2>
              <p className="section-subtitle">
                See why leading jewelers, goldsmiths, and collectors have transitioned entirely to laser technology.
              </p>
            </div>

            <div className="comparison-table-wrapper">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Critical Parameter</th>
                    <th className="highlight-th">GS Lazer Point Technology</th>
                    <th>Traditional Gas Torch Flame</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="parameter-cell">Heat Affected Zone (HAZ)</td>
                    <td className="laser-cell">
                      <div className="status-tag">
                        <Icons.Check />
                        <span>Microscopic (0.01 mm – 0.2 mm)</span>
                      </div>
                    </td>
                    <td className="torch-cell">
                      <div className="status-tag">
                        <Icons.XCircle />
                        <span>Widespread (10 mm – 30 mm+ thermal spread)</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="parameter-cell">Gemstone / Pearl Safety</td>
                    <td className="laser-cell">
                      <div className="status-tag">
                        <Icons.Check />
                        <span>100% Safe to weld adjacent to emeralds, pearls & opals</span>
                      </div>
                    </td>
                    <td className="torch-cell">
                      <div className="status-tag">
                        <Icons.XCircle />
                        <span>High risk of thermal cracking; stones must be unset</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="parameter-cell">Gold / Silver Weight Loss</td>
                    <td className="laser-cell">
                      <div className="status-tag">
                        <Icons.Check />
                        <span>0% Weight Loss (Exact Karat wire added)</span>
                      </div>
                    </td>
                    <td className="torch-cell">
                      <div className="status-tag">
                        <Icons.XCircle />
                        <span>Noticeable loss due to flame oxidation & heavy polishing</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="parameter-cell">Solder Discoloration & Fire-scale</td>
                    <td className="laser-cell">
                      <div className="status-tag">
                        <Icons.Check />
                        <span>Zero Fire-scale; identical color match</span>
                      </div>
                    </td>
                    <td className="torch-cell">
                      <div className="status-tag">
                        <Icons.XCircle />
                        <span>Low-karat solder seams turn dull/gray over time</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="parameter-cell">Porous Metal & Casting Flaws</td>
                    <td className="laser-cell">
                      <div className="status-tag">
                        <Icons.Check />
                        <span>Deep molecular penetration fills pinholes permanently</span>
                      </div>
                    </td>
                    <td className="torch-cell">
                      <div className="status-tag">
                        <Icons.XCircle />
                        <span>Torch heat often expands internal porosity bubbles</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="parameter-cell">Repair Turnaround Time</td>
                    <td className="laser-cell">
                      <div className="status-tag">
                        <Icons.Check />
                        <span>Instant 15 – 30 mins while you wait</span>
                      </div>
                    </td>
                    <td className="torch-cell">
                      <div className="status-tag">
                        <Icons.XCircle />
                        <span>2 to 5 days (requires stone unsetting & resetting)</span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ================= INSTANT ESTIMATOR CALCULATOR ================= */}
        <section id="estimator" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">
                <Icons.LaserSpark /> Instant Estimation
              </span>
              <h2 className="section-title">
                Quick Service & Turnaround Estimator
              </h2>
              <p className="section-subtitle">
                Select your precious metal and service requirements for an instant estimation and fast booking.
              </p>
            </div>

            <div className="estimator-card">
              <div className="estimator-grid">
                <div className="estimator-field">
                  <label htmlFor="calc-metal">Select Metal</label>
                  <select 
                    id="calc-metal"
                    className="estimator-select"
                    value={calcMetal}
                    onChange={(e) => setCalcMetal(e.target.value)}
                  >
                    <option value="gold">Gold (22K / 916 BIS Hallmark)</option>
                    <option value="gold-18k">Gold (18K White / Rose Gold)</option>
                    <option value="gold-24k">Gold (24K Pure)</option>
                    <option value="silver-925">Silver (925 Sterling)</option>
                    <option value="silver-pure">Silver (999 Pure Silver)</option>
                  </select>
                </div>

                <div className="estimator-field">
                  <label htmlFor="calc-service">Required Service</label>
                  <select 
                    id="calc-service"
                    className="estimator-select"
                    value={calcService}
                    onChange={(e) => setCalcService(e.target.value)}
                  >
                    <option value="welding">Precision Laser Welding & Repair</option>
                    <option value="cutting">CNC Laser Sheet Cutting & Nameplate</option>
                    <option value="engraving">Micro-Hallmarking & Custom Engraving</option>
                    <option value="gemsetting">Diamond / Gemstone Claw Re-tipping</option>
                    <option value="antique">Antique Heirloom & Silver Restoration</option>
                  </select>
                </div>

                <div className="estimator-field">
                  <label htmlFor="calc-urgency">Priority / Speed</label>
                  <select 
                    id="calc-urgency"
                    className="estimator-select"
                    value={calcUrgency}
                    onChange={(e) => setCalcUrgency(e.target.value)}
                  >
                    <option value="express">Express (Walk-in / While You Wait)</option>
                    <option value="sameday">Same Day Bench Service</option>
                    <option value="standard">Standard (Next Day Delivery)</option>
                  </select>
                </div>

                <div className="estimator-field">
                  <label htmlFor="calc-count">Number of Pieces</label>
                  <input 
                    id="calc-count"
                    type="number" 
                    min="1" 
                    max="500" 
                    className="estimator-input" 
                    value={itemCount}
                    onChange={(e) => setItemCount(Math.max(1, parseInt(e.target.value) || 1))}
                  />
                </div>
              </div>

              {/* Result Preview */}
              <div className="estimator-result-box">
                <div className="result-info">
                  <span className="result-tag">Estimated Turnaround & Rate Guidance</span>
                  <div className="result-title">
                    ⏱ Turnaround: {estimate.baseTime}
                  </div>
                  <div className="result-note">
                    {estimate.priceNote} • Transparent pricing with 0% metal loss guarantee
                  </div>
                </div>

                <a 
                  href={`https://wa.me/919845012345?text=Hi%20GS%20Lazer%20Point,%20I%20used%20your%20website%20estimator:%20Metal:%20${calcMetal},%20Service:%20${calcService},%20Items:%20${itemCount}.%20Please%20confirm%20booking.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Icons.WhatsApp />
                  <span>Confirm on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT DETAILS & INQUIRY FORM ================= */}
        <section id="contact" className="section contact-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">
                <Icons.Phone /> Get In Touch
              </span>
              <h2 className="section-title">
                Visit Our Workshop or Send an Inquiry
              </h2>
              <p className="section-subtitle">
                Have a delicate ornament to repair or a custom gold/silver laser requirement? Our master technicians are ready to assist.
              </p>
            </div>

            <div className="contact-grid">
              {/* Left Column: Direct Contact Info */}
              <div className="contact-info-panel">
                <div className="contact-card">
                  <div className="contact-card-icon gold">
                    <Icons.Phone />
                  </div>
                  <div className="contact-card-content">
                    <h4>Direct Call & Workshop Line</h4>
                    <p><a href="tel:+919845012345">+91 98450 12345</a></p>
                    <p><a href="tel:+919443067890">+91 94430 67890</a></p>
                    <span style={{ fontSize: '0.78rem', color: 'var(--green-primary)', fontWeight: 600 }}>
                      ● Direct Goldsmith Helpline Available
                    </span>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon">
                    <Icons.WhatsApp />
                  </div>
                  <div className="contact-card-content">
                    <h4>WhatsApp Express Desk</h4>
                    <p>Send photos/sketches of your broken jewelry or design vector for instant quotation.</p>
                    <p>
                      <a 
                        href="https://wa.me/919845012345" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{ color: 'var(--green-primary)', fontWeight: 700 }}
                      >
                        Chat with Master Craftsman →
                      </a>
                    </p>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon gold">
                    <Icons.MapPin />
                  </div>
                  <div className="contact-card-content">
                    <h4>Workshop Location</h4>
                    <p>
                      <strong>GS Lazer Point</strong><br />
                      #42/1, Gold Souk Commercial Complex,<br />
                      Jewellers Street, Near Main Bullion Market,<br />
                      Bangalore - 560002, Karnataka, India.
                    </p>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon">
                    <Icons.Clock />
                  </div>
                  <div className="contact-card-content">
                    <h4>Operating Working Hours</h4>
                    <p><strong>Monday – Saturday:</strong> 9:30 AM – 8:30 PM</p>
                    <p><strong>Sunday:</strong> 10:30 AM – 4:00 PM (By Prior Appointment)</p>
                    <p style={{ color: 'var(--yellow-deep)', fontSize: '0.82rem', fontWeight: 600, marginTop: '4px' }}>
                      ⚡ Same-day express drop-off & pick-up available
                    </p>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon gold">
                    <Icons.Mail />
                  </div>
                  <div className="contact-card-content">
                    <h4>Email Support</h4>
                    <p><a href="mailto:info@gslazerpoint.com">info@gslazerpoint.com</a></p>
                    <p><a href="mailto:orders@gslazerpoint.com">orders@gslazerpoint.com</a></p>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Inquiry Form */}
              <div className="contact-form-panel">
                <h3 className="contact-form-title">Send a Service Inquiry</h3>
                <p className="contact-form-subtitle">
                  Fill in your details below and our laser specialist will get back to you within 30 minutes.
                </p>

                {formSubmitted && (
                  <div className="form-success-alert">
                    <Icons.Check />
                    <span>
                      Thank you! Your inquiry has been received. Our master laser technician will contact you shortly.
                    </span>
                  </div>
                )}

                <form onSubmit={handleFormSubmit}>
                  <div className="form-group-row">
                    <div className="form-group">
                      <label htmlFor="user-name">Your Full Name *</label>
                      <input 
                        id="user-name"
                        type="text" 
                        required
                        className="form-control" 
                        placeholder="e.g. Ramesh Kumar" 
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="user-phone">Mobile / WhatsApp No *</label>
                      <input 
                        id="user-phone"
                        type="tel" 
                        required
                        className="form-control" 
                        placeholder="e.g. +91 98765 43210" 
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group-row">
                    <div className="form-group">
                      <label htmlFor="metal-select">Precious Metal *</label>
                      <select 
                        id="metal-select"
                        className="form-control"
                        value={contactForm.metal}
                        onChange={(e) => setContactForm({ ...contactForm, metal: e.target.value })}
                      >
                        <option value="Gold 22K (916)">Gold 22K (916 BIS)</option>
                        <option value="Gold 18K (White/Rose)">Gold 18K (White / Rose)</option>
                        <option value="Gold 24K (Pure)">Gold 24K (Pure Gold)</option>
                        <option value="Silver 925 (Sterling)">Silver 925 (Sterling Silver)</option>
                        <option value="Silver 999 (Pure)">Silver 999 (Pure Silver)</option>
                        <option value="Platinum / Antique Mixed">Platinum / Antique Mixed</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="service-select">Service Needed *</label>
                      <select 
                        id="service-select"
                        className="form-control"
                        value={contactForm.service}
                        onChange={(e) => setContactForm({ ...contactForm, service: e.target.value })}
                      >
                        <option value="Precision Laser Welding">1. Precision Laser Welding & Micro-Repair</option>
                        <option value="CNC Laser Sheet Cutting">2. CNC Laser Sheet Cutting & Profiling</option>
                        <option value="Micro-Hallmarking & Engraving">3. Micro-Hallmarking & Deep Engraving</option>
                        <option value="Diamond & Claw Setting">4. Diamond & Gemstone Claw Re-tipping</option>
                        <option value="Antique Heirloom Restoration">5. Antique Heirloom & Silver Restoration</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="user-email">Email Address (Optional)</label>
                    <input 
                      id="user-email"
                      type="email" 
                      className="form-control" 
                      placeholder="e.g. yourname@gmail.com" 
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="user-message">Description of Requirement / Ornament Details *</label>
                    <textarea 
                      id="user-message"
                      required
                      className="form-control" 
                      placeholder="Please specify item type (e.g. broken 22K gold chain, 925 silver anklet link, nameplate cutting vector, or diamond ring claw reinforcement)..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="form-submit-btn" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span>Sending Request...</span>
                    ) : (
                      <>
                        <Icons.LaserSpark />
                        <span>Submit Laser Service Request</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= SITE FOOTER ================= */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top-grid">
            {/* Brand Col */}
            <div className="footer-brand-col">
              <a href="#" className="brand-link">
                <div className="logo-wrapper">
                  <img src={logoImg} alt="GS Lazer Point Logo" className="brand-logo-img" />
                </div>
                <div className="brand-text-block">
                  <div className="brand-name">
                    <span className="gold">GS</span>
                    <span>LAZER</span>
                    <span className="point">POINT</span>
                  </div>
                </div>
              </a>
              <p>
                Leading precision laser solutions for Gold & Silver jewelry. 
                Equipped with cutting-edge micro-laser technology, delivering zero-loss, 
                stone-safe repairs, hallmarking, and intricate sheet cutting.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="footer-col-title">Navigation</h4>
              <ul className="footer-links-list">
                <li><a href="#about">About GS Lazer Point</a></li>
                <li><a href="#services">Our 5 Core Services</a></li>
                <li><a href="#metal-focus">Gold & Silver Metallurgy</a></li>
                <li><a href="#why-laser">Why Laser vs Torch</a></li>
                <li><a href="#estimator">Quick Service Estimator</a></li>
                <li><a href="#contact">Workshop Contact</a></li>
              </ul>
            </div>

            {/* Services List */}
            <div>
              <h4 className="footer-col-title">5 Core Services</h4>
              <ul className="footer-links-list">
                <li><a href="#services">1. Precision Laser Welding</a></li>
                <li><a href="#services">2. CNC Laser Sheet Cutting</a></li>
                <li><a href="#services">3. Micro-Hallmarking & HUID</a></li>
                <li><a href="#services">4. Diamond Claw Re-tipping</a></li>
                <li><a href="#services">5. Antique Silver Restoration</a></li>
              </ul>
            </div>

            {/* Contact Quick */}
            <div>
              <h4 className="footer-col-title">Workshop Hours</h4>
              <ul className="footer-links-list">
                <li style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 600 }}>Mon – Sat: 9:30 AM – 8:30 PM</li>
                <li style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Sun: 10:30 AM – 4:00 PM</li>
                <li style={{ marginTop: '10px' }}>
                  <a href="tel:+919845012345" style={{ color: 'var(--green-primary)', fontWeight: 700 }}>
                    📞 +91 98450 12345
                  </a>
                </li>
                <li>
                  <a href="mailto:info@gslazerpoint.com" style={{ color: 'var(--yellow-dark)', fontWeight: 600 }}>
                    ✉ info@gslazerpoint.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <div>
              © {new Date().getFullYear()} <strong>GS Lazer Point</strong>. All Rights Reserved. Precision Gold & Silver Laser Services.
            </div>
            <div className="footer-craft-badge">
              <Icons.Diamond />
              <span>Certified Micro-Laser Craftsmanship</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
