import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const skillsRef = useRef(null);
  const toolsRef = useRef(null);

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

      gsap.fromTo(
        skillsRef.current.children,
        { y: 30, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: skillsRef.current,
            start: 'top 85%',
          },
        }
      );

      gsap.fromTo(
        toolsRef.current.children,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.03,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: toolsRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const masteredSkills = [
    { name: 'HTML5 / CSS3', category: 'Frontend' },
    { name: 'JavaScript (ES6+)', category: 'Frontend' },
    { name: 'React.js', category: 'Frontend' },
    { name: 'Next.js', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'PHP / Laravel', category: 'Backend' },
    { name: 'Python', category: 'Backend' },
    { name: 'MySQL / PostgreSQL', category: 'Database' },
    { name: 'RESTful APIs', category: 'Backend' },
    { name: 'TypeScript', category: 'Frontend' },
    { name: 'Tailwind CSS', category: 'Styling' },
    { name: 'Responsive Web Design', category: 'UI/UX' },
  ];

  const tools = [
    'VS Code', 'Git', 'GitHub', 'Figma', 'Postman', 
    'Docker', 'Vercel', 'npm / yarn', 'Linux Terminal', 'Vite',
    'Netlify', 'Adobe Photoshop', 'Canva'
  ];

  return (
    <section ref={sectionRef} className="skills" id="skills">
      <div className="skills__container">
        <div ref={headingRef} className="skills__heading">
          <span className="section-label">
            <span className="section-label__line" />
            Skills & Tools
          </span>
          <h2 className="skills__title">
            Technologies I've<br />
            <span className="skills__title--gradient">Mastered</span>
          </h2>
        </div>

        <div className="skills__content">
          <div className="skills__mastery">
            <h3 className="skills__subtitle">Core Technologies</h3>
            <div ref={skillsRef} className="skills__grid">
              {masteredSkills.map((skill, i) => (
                <div key={i} className="skill-pill hoverable">
                  <span className="skill-pill__name">{skill.name}</span>
                  <span className="skill-pill__category">{skill.category}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="skills__tools-section">
            <h3 className="skills__subtitle">Tools & Ecosystem</h3>
            <div ref={toolsRef} className="skills__tools">
              {tools.map((tool, i) => (
                <span key={i} className="tool-tag hoverable">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
