import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="contact">
      <section className="subscribe">
        <div>
          <span className="eyebrow">Stay Ahead</span>
          <h2>Get Exclusive Updates on BYD</h2>
        </div>
        <form>
          <input type="email" placeholder="Email address" aria-label="Email address" />
          <button type="submit">Subscribe</button>
        </form>
      </section>
      <div className="footer__links">
        <div>
          <h3>About Us</h3>
          <a href="#about">About BYD</a>
          <a href="#safety">Safety & Technology</a>
          <a href="#sustainability">Sustainability</a>
        </div>
        <div>
          <h3>Vehicles</h3>
          <a href="#atto2">BYD ATTO 2</a>
          <a href="#atto3">BYD ATTO 3</a>
          <a href="#seal">BYD SEAL</a>
          <a href="#sealion">BYD SEALION 7</a>
          <a href="#shark">BYD SHARK 6</a>
        </div>
        <div>
          <h3>Experience</h3>
          <a href="#locations">BYD Locations</a>
          <a href="#charging">BYD Charging</a>
          <a href="#calculator">Savings Calculator</a>
          <a href="#store">Store</a>
          <a href="#contact">Contact Us</a>
        </div>
      </div>
      <p className="copyright">Mega Motor Company (Private) Limited &copy;2026 BYD - Mega Motor</p>
    </footer>
  )
}

export default Footer
