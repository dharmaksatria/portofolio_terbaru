import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const projectsRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current.children,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
          },
        }
      );

      const cards = projectsRef.current.children;
      gsap.fromTo(
        cards,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: projectsRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Dashboard',
      category: 'Web Development',
      desc: 'Dashboard admin e-commerce dengan fitur analitik penjualan, manajemen produk, dan tracking order secara real-time.',
      tech: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
      image: '/images/project1.png',
      color: '#7c5cfc',
    },
    {
      id: 2,
      title: 'Social Connect App',
      category: 'Mobile App Design',
      desc: 'Desain aplikasi sosial media dengan fitur stories, reels, dan real-time messaging untuk generasi muda.',
      tech: ['React Native', 'Firebase', 'Figma', 'Socket.io'],
      image: '/images/project2.png',
      color: '#c4f046',
    },
    {
      id: 3,
      title: 'TaskFlow Manager',
      category: 'Full Stack App',
      desc: 'Aplikasi manajemen tugas dengan kanban board, kolaborasi tim, dan integrasi kalender untuk produktivitas.',
      tech: ['Next.js', 'PostgreSQL', 'Prisma', 'TailwindCSS'],
      image: '/images/project3.png',
      color: '#ff6b6b',
    },
  ];

  return (
    <section ref={sectionRef} className="projects" id="projects">
      <div className="projects__container">
        <div ref={headingRef} className="projects__heading">
          <span className="section-label">
            <span className="section-label__line" />
            Featured Work
          </span>
          <h2 className="projects__title">
            Selected<br />
            <span className="projects__title--gradient">Projects</span>
          </h2>
        </div>

        <div ref={projectsRef} className="projects__grid">
          {projects.map((project, i) => (
            <article
              key={project.id}
              className={`project-card hoverable ${activeProject === i ? 'project-card--active' : ''}`}
              onMouseEnter={() => setActiveProject(i)}
              onMouseLeave={() => setActiveProject(null)}
              style={{ '--project-color': project.color }}
            >
              <div className="project-card__image-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-card__image"
                />
                <div className="project-card__image-overlay" />
              </div>

              <div className="project-card__content">
                <div className="project-card__meta">
                  <span className="project-card__category">{project.category}</span>
                  <span className="project-card__number">0{i + 1}</span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.desc}</p>

                <div className="project-card__tech">
                  {project.tech.map((t, j) => (
                    <span key={j} className="project-card__tech-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-card__cta">
                  <span className="project-card__link">
                    View Project
                    <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                      <path d="M1 13L13 1M13 1H1M13 1V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </div>
              </div>

              <div className="project-card__glow" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
