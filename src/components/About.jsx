import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const certificateData = [
  {
    id: '0LZ0Y441NX65',
    title: 'Introduction to Financial Literacy',
    issuer: 'Dicoding Indonesia',
    date: 'Apr 2026',
    description: 'Kelas Financial Literacy untuk peserta Coding Camp Powered by DBS Foundation. Mempelajari prinsip dasar literasi finansial, pengambilan keputusan keuangan, serta strategi finansial jangka panjang.',
    skills: ['Financial Planning', 'Investing', 'Loan Management'],
    link: 'https://www.dicoding.com/certificates/0LZ0Y441NX65',
    image: 'https://assets.cdn.dicoding.com/original/academy/academy_certificate_placeholder_v3.png'
  },
  {
    id: '53XEDRW8RPRN',
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    issuer: 'Dicoding Indonesia',
    date: 'Nov 2024',
    description: 'Mempelajari manipulasi DOM, Event, dan Web Storage untuk meningkatkan fungsionalitas dan interaktifitas pada website.',
    skills: ['DOM Manipulation', 'Events', 'Web Storage'],
    link: 'https://www.dicoding.com/certificates/53XEDRW8RPRN',
    image: 'https://assets.cdn.dicoding.com/original/academy/academy_certificate_placeholder_v3.png'
  },
  {
    id: '2VX3K78EVXYQ',
    title: 'Belajar Dasar Pemrograman JavaScript',
    issuer: 'Dicoding Indonesia',
    date: 'Nov 2024',
    description: 'Mempelajari dasar JavaScript, sintaks ES6, hingga konsep automation test menggunakan framework populer.',
    skills: ['JavaScript Basics', 'ES6', 'Automation Testing'],
    link: 'https://www.dicoding.com/certificates/2VX3K78EVXYQ',
    image: 'https://assets.cdn.dicoding.com/original/academy/academy_certificate_placeholder_v3.png'
  }
];

export default function About() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const statsRef = useRef(null);
  const cardsRef = useRef(null);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current.children,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        textRef.current.children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        statsRef.current.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
          },
        }
      );

      gsap.fromTo(
        cardsRef.current.children,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { number: '15+', label: 'Projects Completed' },
    { number: '2+', label: 'Years Experience' },
    { number: '3', label: 'Certifications' },
    { number: '∞', label: 'Commitment' },
  ];

  const openModal = (cert) => {
    setSelectedCert(cert);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedCert(null);
    document.body.style.overflow = '';
  };

  return (
    <section ref={sectionRef} className="about" id="about">
      <div className="about__container">
        <div className="about__top">
          <div ref={headingRef} className="about__heading">
            <span className="section-label">
              <span className="section-label__line" />
              About Me
            </span>
            <h2 className="about__title">
              Crafting Clean<br />
              <span className="about__title--gradient">Digital Solutions</span>
            </h2>
          </div>

          <div ref={textRef} className="about__text">
            <p>
              Halo! Saya <strong>Dharma Ksatria Gunawan</strong>, seorang siswa di <strong>SMKN 1 Ciomas</strong> jurusan
              Pengembangan Perangkat Lunak dan Gim (PPLG). Saya fokus pada pembuatan aplikasi web modern yang bersih, cepat, dan fungsional.
            </p>
            <p>
              Saya menggabungkan kematangan teknis dengan estetika desain untuk menciptakan pengalaman digital yang bermakna. Terus belajar dan beradaptasi dengan teknologi terbaru adalah prinsip utama saya.
            </p>
          </div>
        </div>

        <div ref={statsRef} className="about__stats">
          {stats.map((stat, i) => (
            <div key={i} className="about__stat">
              <span className="about__stat-number">{stat.number}</span>
              <span className="about__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="about__certificates-section">
          <h3 className="about__section-title">Professional Certifications</h3>
          <div ref={cardsRef} className="about__certificates">
            {certificateData.map((cert, i) => (
              <div 
                key={i} 
                className="about__cert-card hoverable"
                onClick={() => openModal(cert)}
              >
                <div className="about__cert-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 15l-2 5l9-9l-15-4l3 10l2-5z" />
                  </svg>
                </div>
                <h3 className="about__cert-title">{cert.title}</h3>
                <p className="about__cert-issuer">{cert.issuer}</p>
                <div className="about__cert-footer">
                  <span className="about__cert-date">{cert.date}</span>
                  <span className="about__cert-more">View Details →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal / Lightbox */}
      {selectedCert && (
        <div className="cert-modal" onClick={closeModal}>
          <div className="cert-modal__content" onClick={e => e.stopPropagation()}>
            <button className="cert-modal__close" onClick={closeModal}>&times;</button>
            <div className="cert-modal__body">
              <div className="cert-modal__image-side">
                <img src={selectedCert.image} alt={selectedCert.title} />
              </div>
              <div className="cert-modal__info-side">
                <h2 className="cert-modal__title">{selectedCert.title}</h2>
                <p className="cert-modal__id">Credential ID: {selectedCert.id}</p>
                <div className="cert-modal__description">
                  <h3>About this Certificate</h3>
                  <p>{selectedCert.description}</p>
                </div>
                <div className="cert-modal__footer">
                  <a 
                    href={selectedCert.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="cert-modal__verify-btn"
                  >
                    Verify Credential
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
