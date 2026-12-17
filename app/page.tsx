"use client";

import { useState } from "react";

const services = [
  { number: "01", title: "Music & Artist Development", text: "Creative direction, artist identity, music projects and support for emerging voices.", image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=85", alt: "Professional music production studio" },
  { number: "02", title: "Photography & Videography", text: "Portraits, events, brand visuals and cinematic stories captured with intention.", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85", alt: "Professional camera ready for a shoot" },
  { number: "03", title: "Graphic Design & Branding", text: "Visual identities, campaign artwork, posters and digital design with a clear point of view.", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=85", alt: "Creative graphic design work" },
  { number: "04", title: "Podcast & Audio Production", text: "Podcast concepts, recording, editing and production for conversations that matter.", image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=85", alt: "Podcast microphone and recording setup" },
  { number: "05", title: "Digital Content & Marketing", text: "Social-first storytelling and content that helps ideas connect with their audience.", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85", alt: "Creative live event and audience" },
  { number: "06", title: "Music Videos & Film", text: "Visual concepts, production and editing that bring an artist's story to the screen.", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=85", alt: "Cinema camera on a film set" }
];

const projects = [
  { name: "MIC CHECK WITH BRADO", category: "Podcast · Conversation · Youth stories", description: "Every Voice Deserves a Mic. A conversation platform exploring health, education, creativity and everyday experiences.", image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=85", tag: "PODCAST" },
  { name: "BRADO KE", category: "Music · Artist identity", description: "The artist and creative voice behind stories shaped by life, faith, love, struggle and hope.", image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=85", tag: "ARTIST" },
  { name: "BRADO STREAMS", category: "Music technology · Platform vision", description: "A developing music-streaming venture designed to connect Kenyan artists and listeners, with ambitions beyond Kenya.", image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=85", tag: "IN DEVELOPMENT" },
  { name: "BRADO ORIGINALS", category: "Fashion · Culture · Merchandise", description: "A creative retail and merchandise concept bringing the studio's visual identity into everyday style.", image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=85", tag: "CREATIVE BRAND" }
];

const values = [
  ["Creativity", "We stay curious, explore ideas and make room for original expression."],
  ["Purpose", "We want every project to have a clear reason, message and audience."],
  ["Collaboration", "We believe the strongest work grows through listening and working together."],
  ["Impact", "We aim to create work that connects with people and contributes something meaningful."]
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand-lockup" href="#home" aria-label="BRADO FOCUS STUDIO home" onClick={closeMenu}>
          <img className="studio-logo" src="/brado-focus-studio-logo.svg" alt="BRADO FOCUS Studio" />
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "navigation navigation-open" : "navigation"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#portfolio" onClick={closeMenu}>Portfolio</a>
          <a href="#founder" onClick={closeMenu}>Founder</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <span>↗</span></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-photo" role="img" aria-label="Creative production studio with professional equipment" />
        <div className="hero-shade" />
        <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-line" /> NAIROBI, KENYA · CREATIVE MEDIA & ENTERTAINMENT</p>
          <h1>Ideas deserve<br />to be <span>seen.</span><br />Stories deserve<br />to be <span>heard.</span></h1>
          <p className="hero-copy">We turn creative ideas into meaningful experiences through music, media, design and storytelling.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#portfolio">Explore our work <span>↗</span></a>
            <a className="text-link" href="#about">Discover the studio <span>↓</span></a>
          </div>
        </div>
        <div className="hero-stamp"><span>BRADO</span><b>FOCUS</b><small>STUDIO / EST. WITH PURPOSE</small></div>
        <div className="hero-bottom"><span>CREATE. CONNECT. INSPIRE. IMPACT.</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="section-kicker">01 / WHO WE ARE</div>
        <div className="intro-grid">
          <h2>A creative studio<br />with <span>purpose.</span></h2>
          <div className="intro-copy">
            <p className="lead">BRADO FOCUS STUDIO is an independent creative media and entertainment studio based in Nairobi, Kenya.</p>
            <p>We bring together music, photography, videography, graphic design, podcasting and digital content under one creative roof. We work to turn ideas into stories, stories into experiences, and creative energy into meaningful impact.</p>
            <p>Our world includes artist-led projects, media platforms and emerging creative ventures. We value originality, collaboration and work that gives people and ideas room to be seen and heard.</p>
            <p className="signature">Create. Connect. Inspire. Impact.</p>
          </div>
        </div>
        <div className="intro-image-strip">
          <img src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1000&q=85" alt="Music production workspace" />
          <img src="https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=85" alt="Graphic design and visual identity" />
          <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85" alt="Live creative event" />
        </div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-heading">
          <div><div className="section-kicker">02 / WHAT WE DO</div><h2>Creative work.<br /><span>Real impact.</span></h2></div>
          <p>From the first idea to the final frame, we bring creative disciplines together to help people, artists and brands tell their stories.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => <article className="service-card" key={service.number}>
            <div className="service-image"><img src={service.image} alt={service.alt} loading="lazy" /><span>{service.number}</span></div>
            <div className="service-card-copy"><span className="service-arrow">↗</span><h3>{service.title}</h3><p>{service.text}</p></div>
          </article>)}
        </div>
      </section>

      <section className="portfolio section-pad" id="portfolio">
        <div className="section-heading">
          <div><div className="section-kicker">03 / SELECTED PROJECTS & PLATFORMS</div><h2>Our ideas.<br /><span>In motion.</span></h2></div>
          <p>A growing creative ecosystem of artist projects, media platforms and ventures developed under the BRADO FOCUS STUDIO vision.</p>
        </div>
        <div className="portfolio-grid">
          {projects.map((project, index) => <article className={index === 0 ? "project-card project-featured" : "project-card"} key={project.name}>
            <div className="project-image"><img src={project.image} alt={project.name + " visual"} loading="lazy" /><span className="project-tag">{project.tag}</span><span className="project-index">0{index + 1}</span></div>
            <div className="project-copy"><p>{project.category}</p><h3>{project.name}</h3><span>{project.description}</span></div>
          </article>)}
        </div>
        <p className="portfolio-note">Visuals are illustrative. Project cards introduce studio initiatives and are not presented as a complete client-work archive.</p>
      </section>

      <section className="founder section-pad" id="founder">
        <div className="section-kicker">04 / THE PERSON BEHIND THE FOCUS</div>
        <div className="founder-grid">
          <div className="founder-visual">
            <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85" alt="Portrait placeholder representing the founder profile" loading="lazy" />
            <div className="founder-caption"><span>FOUNDER / C.E.O.</span><b>BRADO KE</b></div>
          </div>
          <div className="founder-copy">
            <p className="founder-overline">FOUNDER & CREATIVE LEAD</p>
            <h2>Meet <span>Brado Ke.</span></h2>
            <p className="founder-lead">Artist. Media creative. Storyteller. Founder.</p>
            <p>BRADO FOCUS STUDIO was founded by Brado Ke, the creative identity of Bradley Luvai. Working across music, photography, graphic design, digital content and podcasting, Brado brings an artist's perspective to building a home for ideas and creative expression.</p>
            <p>His vision is to create opportunities for emerging voices, connect creative disciplines and build platforms that tell authentic stories from Kenya to the wider world.</p>
            <div className="founder-links"><a href="https://www.instagram.com/official_brado_ke/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.youtube.com/@Brado_ke" target="_blank" rel="noreferrer">YouTube ↗</a></div>
            <p className="founder-image-note">Portrait shown is a temporary stock image. Replace with an approved founder photograph before public promotion.</p>
          </div>
        </div>
      </section>

      <section className="brands section-pad" id="brands">
        <div className="section-heading">
          <div><div className="section-kicker">05 / THE CREATIVE ECOSYSTEM</div><h2>More than a studio.<br /><span>A growing vision.</span></h2></div>
          <p>Distinct projects and platforms, each with its own voice, audience and purpose.</p>
        </div>
        <div className="brand-grid">
          <article className="brand-card"><span className="brand-monogram">BK</span><p className="brand-type">ARTIST & CREATIVE IDENTITY</p><h3>BRADO KE</h3><p>Music and expression shaped by real-life experiences, faith, love and resilience.</p><a href="https://www.youtube.com/@Brado_ke" target="_blank" rel="noreferrer">Explore artist channel ↗</a></article>
          <article className="brand-card"><span className="brand-monogram">MC</span><p className="brand-type">PODCAST & CONVERSATIONS</p><h3>MIC CHECK WITH BRADO</h3><p>Every Voice Deserves a Mic. Conversations across health, education, creativity and everyday life.</p><a href="#contact">Discuss a podcast collaboration ↗</a></article>
          <article className="brand-card"><span className="brand-monogram">BS</span><p className="brand-type">MUSIC STREAMING VISION</p><h3>BRADO STREAMS</h3><p>A developing platform vision connecting Kenyan artists and listeners, with plans to grow across Africa and beyond.</p><a href="#contact">Partner with the project ↗</a></article>
          <article className="brand-card"><span className="brand-monogram">BO</span><p className="brand-type">FASHION & MERCHANDISE</p><h3>BRADO ORIGINALS</h3><p>Creative culture expressed through clothing, footwear and studio merchandise.</p><a href="#contact">Ask about the brand ↗</a></article>
        </div>
      </section>

      <section className="values section-pad">
        <div className="section-kicker">06 / WHAT GUIDES US</div>
        <div className="values-heading"><h2>Built on ideas.<br /><span>Guided by values.</span></h2><p>We want the process to feel as considered as the final result.</p></div>
        <div className="values-grid">{values.map(([title, text], i) => <article key={title}><b>0{i + 1}</b><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="approach section-pad" id="work">
        <div className="section-kicker">07 / OUR APPROACH</div>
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
        <div className="section-kicker">08 / START A CONVERSATION</div>
        <div className="contact-inner">
          <p className="contact-label">HAVE AN IDEA? LET’S CREATE SOMETHING.</p>
          <h2>Your vision.<br /><span>Our focus.</span></h2>
          <p className="contact-copy">For creative projects, collaborations, artist development, media production and partnerships, tell us what you have in mind.</p>
          <div className="contact-actions">
            <a className="button button-dark" href="https://wa.me/?text=Hello%20BRADO%20FOCUS%20STUDIO%2C%20I%27d%20like%20to%20discuss%20a%20creative%20project." target="_blank" rel="noreferrer">Enquire on WhatsApp <span>↗</span></a>
            <a className="contact-social" href="https://www.instagram.com/official_brado_ke/" target="_blank" rel="noreferrer">Instagram ↗</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand-lockup footer-lockup" href="#home"><img className="studio-logo" src="/brado-focus-studio-logo.svg" alt="BRADO FOCUS Studio" /></a>
        <p>CREATE. CONNECT. INSPIRE. IMPACT.</p>
        <div className="footer-links"><a href="https://www.instagram.com/official_brado_ke/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.youtube.com/@Brado_ke" target="_blank" rel="noreferrer">YouTube ↗</a><a href="mailto:hello@bradofocusstudio.com">Email the studio ↗</a><a href="#home">Back to top ↑</a></div>
        <small className="copyright">© {new Date().getFullYear()} BRADO FOCUS STUDIO. ALL RIGHTS RESERVED. · NAIROBI, KENYA</small>
      </footer>
    </main>
  );
}
