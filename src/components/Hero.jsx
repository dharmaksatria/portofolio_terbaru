import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';

export default function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);
  const scrollRef = useRef(null);
  const badgeRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 3.2 });

    tl.fromTo(
      badgeRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    )
    .fromTo(
      titleRef.current.children,
      { y: 120, opacity: 0, rotateX: 40 },
      { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.15, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(
      subtitleRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    )
    .fromTo(
      descRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo(
      ctaRef.current.children,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(
      imageRef.current,
      { scale: 0.8, opacity: 0, y: 60 },
      { scale: 1, opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
      '-=1'
    )
    .fromTo(
      scrollRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.3'
    );

    // Floating animation for image
    gsap.to(imageRef.current, {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 4.5,
    });

    return () => tl.kill();
  }, []);

  return (
    <section ref={heroRef} className="hero" id="hero">
      <div className="hero__bg-grid" />
      <div className="hero__bg-gradient" />
      <div className="hero__noise" />

      <div className="hero__container">
        <div className="hero__content">
          <div ref={badgeRef} className="hero__badge">
            <span className="hero__badge-dot" />
            <span>Available for opportunities</span>
          </div>

          <div ref={titleRef} className="hero__title">
            <div className="hero__title-line">
              <span className="hero__title-word">Creative</span>
            </div>
            <div className="hero__title-line">
              <span className="hero__title-word hero__title-word--outline">Developer</span>
              <span className="hero__title-word hero__title-word--accent">&</span>
            </div>
            <div className="hero__title-line">
              <span className="hero__title-word">Designer</span>
            </div>
          </div>

          <p ref={subtitleRef} className="hero__subtitle">
            Dharma Ksatria Gunawan
          </p>

          <p ref={descRef} className="hero__desc">
            Siswa SMKN 1 Ciomas yang bersemangat dalam membangun pengalaman digital
            yang memukau. Menggabungkan kreativitas dan teknologi untuk menciptakan
            solusi web yang inovatif.
          </p>

          <div ref={ctaRef} className="hero__cta">
            <a href="#projects" className="hero__btn hero__btn--primary hoverable" onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <span>View Projects</span>
              <svg width="18" height="18" viewBox="0 0 14 14" fill="none">
                <path d="M1 13L13 1M13 1H1M13 1V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#about" className="hero__btn hero__btn--secondary hoverable" onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <span>About Me</span>
            </a>
          </div>
        </div>

        <div ref={imageRef} className="hero__visual">
          <div className="hero__image-wrapper">
            <img src="/images/profile.jpg" alt="Dharma Ksatria Gunawan" className="hero__image" />
            <div className="hero__image-overlay" />
            <div className="hero__image-ring" />
            <div className="hero__image-ring hero__image-ring--2" />
          </div>
          <div className="hero__floating-card hero__floating-card--1">
            <span className="hero__floating-icon">⚡</span>
            <span>Full Stack Dev</span>
          </div>
          <div className="hero__floating-card hero__floating-card--2">
            <span className="hero__floating-icon">🎨</span>
            <span>UI/UX Design</span>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="hero__scroll">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>

      <div className="hero__marquee">
        <div className="hero__marquee-track">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="hero__marquee-text">
              WEB DEVELOPER • UI/UX DESIGNER • CREATIVE CODER • PROBLEM SOLVER •&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
