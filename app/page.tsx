"use client";

import { useState } from "react";

const services = [
  { number: "01", title: "Music & Artist Development", text: "Music production, creative direction and support for emerging artists finding their sound." },
  { number: "02", title: "Photography & Videography", text: "Visual storytelling for people, brands, events and meaningful moments." },
  { number: "03", title: "Graphic Design & Branding", text: "Visual identities, campaign artwork, posters and digital design that make brands memorable." },
  { number: "04", title: "Podcast & Audio Production", text: "Podcast concepts, recording, editing and production built around powerful conversations." },
  { number: "05", title: "Digital Content & Marketing", text: "Creative content and digital storytelling that help ideas reach the right audience." },
  { number: "06", title: "Music Videos & Film", text: "From concept to screen, we shape stories into compelling visual experiences." }
];

const brands = [
  { name: "BRADO KE", type: "Artist & creative identity", description: "Music, expression and stories shaped by real-life experiences.", mark: "BK" },
  { name: "MIC CHECK WITH BRADO", type: "Podcast & conversations", description: "Every Voice Deserves a Mic. Conversations across health, education and everyday life.", mark: "MC" },
  { name: "BRADO STREAMS", type: "Music streaming", description: "A platform vision connecting Kenyan music, artists and listeners.", mark: "BS" },
  { name: "BRADO ORIGINALS", type: "Fashion & merchandise", description: "Creative culture expressed through clothing, footwear and merchandise.", mark: "BO" }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand-lockup" href="#home" aria-label="BRADO FOCUS STUDIO home" onClick={closeMenu}>
          <img className="studio-logo" src="/brado-focus-studio-logo.svg" alt="BRADO FOCUS Studio" />
          <span className="brand-type"><strong>BRADO</strong><small>FOCUS</small><em>Studio</em></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "navigation navigation-open" : "navigation"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#brands" onClick={closeMenu}>Our brands</a>
          <a href="#work" onClick={closeMenu}>Our approach</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <span>↗</span></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-line" /> INDEPENDENT CREATIVE MEDIA & ENTERTAINMENT</p>
          <h1>Ideas deserve<br />to be <span>seen.</span><br />Stories deserve<br />to be <span>heard.</span></h1>
          <p className="hero-copy">We turn creative ideas into meaningful experiences through music, media, design and storytelling.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#services">Explore what we do <span>↗</span></a>
            <a className="text-link" href="#about">Discover the studio <span>↓</span></a>
          </div>
        </div>
        <div className="hero-side-note"><span>NAIROBI, KENYA</span><span>CREATIVITY WITHOUT LIMITS</span></div>
        <div className="hero-bottom"><span>CREATE. CONNECT. INSPIRE. IMPACT.</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="section-kicker">01 / WHO WE ARE</div>
        <div className="intro-grid">
          <h2>A creative studio<br />with <span>purpose.</span></h2>
          <div className="intro-copy">
            <p className="lead">BRADO FOCUS STUDIO is a creative media and entertainment studio built to turn ideas into impact.</p>
            <p>We bring together music, photography, videography, design, podcasting and digital content under one creative roof. Our work is driven by curiosity, collaboration and the belief that every story deserves a platform.</p>
            <p className="signature">Create. Connect. Inspire. Impact.</p>
          </div>
        </div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-heading">
          <div><div className="section-kicker">02 / WHAT WE DO</div><h2>Creative work.<br /><span>Real impact.</span></h2></div>
          <p>One studio. Multiple creative disciplines. A shared focus on work that connects with people.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => <article className="service-card" key={service.number}>
            <span className="service-number">{service.number}</span><span className="service-arrow">↗</span>
            <h3>{service.title}</h3><p>{service.text}</p>
          </article>)}
        </div>
      </section>

      <section className="brands section-pad" id="brands">
        <div className="section-heading">
          <div><div className="section-kicker">03 / THE CREATIVE ECOSYSTEM</div><h2>More than a studio.<br /><span>A growing vision.</span></h2></div>
          <p>Our creative world is home to distinct projects and platforms, each with its own voice and purpose.</p>
        </div>
        <div className="brand-grid">
          {brands.map((brand, index) => <article className="brand-card" key={brand.name}>
            <div className="brand-card-top"><span className="brand-monogram">{brand.mark}</span><span>0{index + 1} / 04</span></div>
            <p className="brand-type">{brand.type}</p><h3>{brand.name}</h3><p className="brand-description">{brand.description}</p>
          </article>)}
        </div>
      </section>

      <section className="approach section-pad" id="work">
        <div className="section-kicker">04 / OUR APPROACH</div>
        <div className="approach-grid">
          <h2>Good work starts<br />with <span>focus.</span></h2>
          <div className="approach-list">
            <div><b>01</b><span><strong>Listen first.</strong><small>We understand the idea, the people and the purpose behind every project.</small></span></div>
            <div><b>02</b><span><strong>Create with intention.</strong><small>We bring strategy and imagination together to shape the right solution.</small></span></div>
            <div><b>03</b><span><strong>Make it matter.</strong><small>We aim for work that communicates clearly, connects deeply and leaves an impression.</small></span></div>
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="section-kicker">05 / START A CONVERSATION</div>
        <div className="contact-inner">
          <p className="contact-label">HAVE AN IDEA? LET’S CREATE SOMETHING.</p>
          <h2>Your vision.<br /><span>Our focus.</span></h2>
          <p className="contact-copy">For creative projects, collaborations, artist development, media production and partnership enquiries, connect with the studio.</p>
          <a className="button button-dark" href="https://www.instagram.com/official_brado_ke/" target="_blank" rel="noreferrer">Connect with the studio <span>↗</span></a>
        </div>
      </section>

      <footer className="footer">
        <a className="brand-lockup footer-lockup" href="#home">
          <img className="studio-logo" src="/brado-focus-studio-logo.svg" alt="BRADO FOCUS Studio" />
          <span className="brand-type"><strong>BRADO</strong><small>FOCUS</small><em>Studio</em></span>
        </a>
        <p>CREATE. CONNECT. INSPIRE. IMPACT.</p>
        <div className="footer-links"><a href="https://www.instagram.com/official_brado_ke/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.youtube.com/@Brado_ke" target="_blank" rel="noreferrer">YouTube ↗</a><a href="#home">Back to top ↑</a></div>
        <small className="copyright">© {new Date().getFullYear()} BRADO FOCUS STUDIO. ALL RIGHTS RESERVED.</small>
      </footer>
    </main>
  );
}
