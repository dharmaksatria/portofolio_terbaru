import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#hero" className="footer__logo hoverable">
              <span className="footer__logo-accent">D</span>KG
              <span className="footer__logo-dot" />
            </a>
            <p className="footer__tagline">
              Crafting digital experiences with passion and precision.
            </p>
          </div>

          <div className="footer__links">
            <div className="footer__link-group">
              <h4 className="footer__link-title">Navigation</h4>
              <a href="#about" className="footer__link hoverable">About</a>
              <a href="#skills" className="footer__link hoverable">Skills</a>
              <a href="#projects" className="footer__link hoverable">Projects</a>
              <a href="#contact" className="footer__link hoverable">Contact</a>
            </div>
            <div className="footer__link-group">
              <h4 className="footer__link-title">Social</h4>
              <a href="https://github.com/dharmaksatria" target="_blank" rel="noopener noreferrer" className="footer__link hoverable">GitHub</a>
              <a href="https://www.linkedin.com/in/dharma-ksatria-851983364" target="_blank" rel="noopener noreferrer" className="footer__link hoverable">LinkedIn</a>
              <a href="https://instagram.com/dhrmsatria" target="_blank" rel="noopener noreferrer" className="footer__link hoverable">Instagram</a>
            </div>
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p className="footer__copy">
            © {currentYear} Dharma Ksatria Gunawan. All rights reserved.
          </p>
          <p className="footer__credit">
            Designed & Built with <span className="footer__heart">♥</span> in Ciomas
          </p>
        </div>
      </div>

      <div className="footer__marquee">
        <div className="footer__marquee-track">
          {[...Array(3)].map((_, i) => (
            <span key={i} className="footer__marquee-text">
              DHARMA KSATRIA GUNAWAN •&nbsp;
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
