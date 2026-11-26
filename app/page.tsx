"use client";

import { useState } from "react";
import { SiteMotion } from "./site-motion";
import { WaffleVisual } from "./waffle-visual";

const flavours = [
  {
    name: "Chocolate Bliss",
    shortName: "Chocolate",
    description: "Golden, crisp-edged waffles with a generous pour of silky chocolate sauce.",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=1000&q=88",
    alt: "Freshly made waffle with chocolate sauce and berries",
    theme: "chocolate",
  },
  {
    name: "Vanilla Dream",
    shortName: "Vanilla",
    description: "Warm waffles meet soft vanilla cream for a simple, lovely kind of indulgence.",
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1000&q=88",
    alt: "Golden breakfast waffle with fruit and cream",
    theme: "vanilla",
  },
  {
    name: "Strawberry Delight",
    shortName: "Strawberry",
    description: "Juicy strawberries, a dreamy drizzle and a fresh little burst in every bite.",
    image: "https://images.unsplash.com/photo-1518635017498-87f514b751ba?auto=format&fit=crop&w=1000&q=88",
    alt: "Fresh strawberries ready for a sweet dessert",
    theme: "strawberry",
  },
];

const benefits = [
  { icon: "✳", title: "Freshly prepared", text: "Made warm when you order." },
  { icon: "♡", title: "Quality ingredients", text: "Thoughtfully chosen, always." },
  { icon: "✦", title: "Irresistible flavours", text: "Three signatures, zero regrets." },
  { icon: "⌁", title: "Affordable indulgence", text: "A little treat goes a long way." },
];

function WaffleMark({ light = false }: { light?: boolean }) {
  return (
    <span className={`waffle-mark${light ? " waffle-mark-light" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 42 42" fill="none">
        <path d="M8 4.5h26a3.5 3.5 0 0 1 3.5 3.5v26a3.5 3.5 0 0 1-3.5 3.5H8A3.5 3.5 0 0 1 4.5 34V8A3.5 3.5 0 0 1 8 4.5Z" />
        <path d="M14 5v32M21 5v32M28 5v32M5 14h32M5 21h32M5 28h32" />
      </svg>
    </span>
  );
}

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [flavour, setFlavour] = useState(flavours[0].name);
  const [quantity, setQuantity] = useState(1);
  const selectedFlavour = flavours.find((item) => item.name === flavour) ?? flavours[0];

  const orderMessage = encodeURIComponent(`Hi Waffle King! I'd like to order ${quantity} ${flavour}${quantity > 1 ? " waffles" : " waffle"}.`);
  const whatsappLink = `https://wa.me/?text=${orderMessage}`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <SiteMotion />
      <div className="announcement"><span className="announcement-sparkle">✳</span> A little joy, made fresh. <a href="#menu">Meet your new favourite <span>↗</span></a></div>

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Waffle King home">
          <WaffleMark /><span>waffle<span className="brand-king">king</span><i>®</i></span>
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} id="main-nav" aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a><a href="#menu" onClick={closeMenu}>Menu</a><a href="#about" onClick={closeMenu}>Our story</a><a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-order" href="#order" onClick={closeMenu}>Order now <ArrowIcon /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> YOUR NEW HAPPY PLACE</p>
          <h1>Happiness<br />in every <span className="hero-script">bite.</span></h1>
          <p className="hero-description">Three irresistible flavours.<br className="desktop-break" /> One delicious obsession.</p>
          <div className="hero-actions"><a className="button button-dark" href="#menu">Explore the menu <ArrowIcon /></a><a className="text-link" href="#order">Order a little joy <span>↗</span></a></div>
          <a className="hero-scroll" href="#menu"><span aria-hidden="true">↓</span> Scroll for the good stuff</a>
        </div>
        <WaffleVisual flavours={flavours} onOrder={setFlavour} />
      </section>

      <div className="marquee" aria-label="Fresh waffles, good days, happy hearts"><div className="marquee-track"><span>FRESH OFF THE IRON</span><i>✳</i><span>GOOD DAYS START SWEET</span><i>✳</i><span>FRESH OFF THE IRON</span><i>✳</i><span>GOOD DAYS START SWEET</span><i>✳</i></div></div>

      <section className="menu-section section-pad" id="menu">
        <div className="section-heading menu-heading" data-reveal><div><p className="eyebrow"><span className="eyebrow-line" /> OUR SIGNATURE FLAVOURS</p><h2>Pick your <span>happy.</span></h2></div><p className="section-intro">Three signature waffles, made for the moment you need something lovely.</p></div>
        <div className="flavour-grid">
          {flavours.map((item) => <article className={`flavour-card ${item.theme}`} key={item.name} data-reveal>
            <div className="flavour-image-wrap"><img src={item.image} alt={item.alt} loading="lazy" /></div>
            <div className="flavour-body"><h3>{item.name}</h3><p>{item.description}</p><div className="card-footer"><span className="price-placeholder">Price coming soon</span><a href="#order" onClick={() => setFlavour(item.name)} aria-label={`Order ${item.name}`}>Order <ArrowIcon /></a></div></div>
          </article>)}
        </div>
        <p className="menu-footnote"><span>✳</span> Every waffle is made fresh, just for you.</p>
      </section>

      <section className="story-section" id="about">
        <div className="story-image"><img src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=88" alt="A freshly baked golden treat, ready to share" loading="lazy" /><span className="story-image-caption">A LITTLE MORE LOVE<br />IN EVERY LAYER</span><span className="story-image-spark">✳</span></div>
        <div className="story-copy" data-reveal><p className="eyebrow"><span className="eyebrow-line" /> OUR STORY</p><h2>We believe<br />life is better<br /><span>with waffles.</span></h2><p className="story-body">Waffle King started with one simple idea: make a dessert that turns an ordinary day into a reason to smile. We bring good ingredients, golden waffles and a whole lot of heart to every order.</p><a className="text-link story-link" href="#order">Come have a bite <span>↗</span></a><div className="story-signature">Made with love <span>♡</span></div></div>
      </section>

      <section className="why-section section-pad">
        <div className="section-heading centered" data-reveal><p className="eyebrow"><span className="eyebrow-line" /> THE WAFFLE KING WAY <span className="eyebrow-line" /></p><h2>Little things. <span>Big smiles.</span></h2><p className="section-intro">The details are what make the good stuff great.</p></div>
        <div className="benefit-grid">{benefits.map((benefit, i) => <div className="benefit" key={benefit.title} data-reveal><span className={`benefit-icon benefit-${i + 1}`}>{benefit.icon}</span><h3>{benefit.title}</h3><p>{benefit.text}</p></div>)}</div>
      </section>

      <section className="reviews-section section-pad" id="reviews">
        <div className="reviews-top" data-reveal><div><p className="eyebrow"><span className="eyebrow-line" /> CUSTOMER REVIEWS</p><h2>Sweet words<br /><span>from sweet people.</span></h2></div><div className="review-note">Customer stories<br />coming soon <span>♡</span></div></div>
        <div className="review-cards" data-reveal><article className="review-card review-card-feature"><div className="quote-mark">“</div><p>Have a waffle story you’d like to share? We’d love to hear what made your day a little sweeter.</p><div className="review-byline"><span className="review-avatar">♡</span><span><strong>Your name here</strong><small>Waffle fan, presumably</small></span></div></article><article className="review-card review-card-plain"><div className="review-stars">★★★★★</div><p>Your first review could go right here. Tried a flavour you loved? Tell us about it.</p><div className="review-byline"><span className="review-avatar avatar-pink">✳</span><span><strong>First bite soon</strong><small>Future regular</small></span></div></article><div className="review-aside"><span className="review-aside-icon">✧</span><p>Real waffles.<br />Real people.<br /><em>Real happy.</em></p><span className="review-aside-heart">♡</span></div></div>
        <p className="review-disclaimer">Review cards are placeholders until we have genuine customer feedback.</p>
      </section>

      <section className="order-section" id="order">
        <div className="order-decoration order-decoration-left" aria-hidden="true">✳</div><div className="order-decoration order-decoration-right" aria-hidden="true">✦</div>
        <div className="order-copy" data-reveal><p className="eyebrow"><span className="eyebrow-line" /> ORDER YOUR WAFFLES</p><h2>Craving<br />something <span>sweet?</span></h2><p>Your favourite waffle is just a click away.</p><div className="order-doodle">made fresh for you <span>♡</span></div></div>
        <form className="order-card" data-flavour={selectedFlavour.theme} data-reveal onSubmit={(event) => { event.preventDefault(); window.open(whatsappLink, "_blank", "noopener,noreferrer"); }}>
          <div className="order-card-head" aria-hidden="true">
            <WaffleMark />
            <span className="order-selection" key={flavour}>{flavour}</span>
          </div>
          <label htmlFor="flavour">Choose your flavour</label><div className="select-wrap"><select id="flavour" value={flavour} onChange={(event) => setFlavour(event.target.value)}>{flavours.map((item) => <option key={item.name}>{item.name}</option>)}</select><span>⌄</span></div>
          <p className="quantity-label" id="quantity-label">How many?</p>
          <div className="quantity-control" role="group" aria-labelledby="quantity-label">
            <button type="button" disabled={quantity === 1} aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button>
            <output id="quantity" aria-live="polite"><span key={quantity}>{quantity}</span></output>
            <button type="button" disabled={quantity === 20} aria-label="Increase quantity" onClick={() => setQuantity((value) => Math.min(20, value + 1))}>+</button>
          </div>
          <button className="button button-dark whatsapp-button" type="submit"><span className="whatsapp-icon">◉</span> Order via WhatsApp <ArrowIcon /></button>
          <p className="order-card-note">We’ll help you place your order in a quick chat.</p>
        </form>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-main"><div className="footer-brand-col"><a className="brand footer-brand" href="#home"><WaffleMark light /><span>waffle<span className="brand-king">king</span><i>®</i></span></a><p>A little joy,<br />made fresh.</p><div className="social-links"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a><a href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp ↗</a></div></div><div className="footer-info"><div><p className="footer-label">SAY HELLO</p><a href="#order">WhatsApp ordering ↗</a><p className="placeholder-copy">Add your business number</p></div><div><p className="footer-label">COME FIND US</p><p>Location coming soon</p><p className="placeholder-copy">Add your address here</p></div><div><p className="footer-label">WHEN WE'RE OPEN</p><p>Hours coming soon</p><p className="placeholder-copy">Add your opening hours</p></div></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Waffle King. Made with a little extra love.</span><a href="#home">Back to the top ↑</a><span className="footer-sparkle">✳</span></div>
      </footer>
    </main>
  );
}
