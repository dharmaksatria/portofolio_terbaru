import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './Preloader.css';

export default function Preloader({ onComplete }) {
  const preloaderRef = useRef(null);
  const counterRef = useRef(null);
  const nameRef = useRef(null);
  const overlayRef = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      },
    });

    // Counter animation
    const counter = { val: 0 };
    tl.to(counter, {
      val: 100,
      duration: 2.5,
      ease: 'power2.inOut',
      onUpdate: () => setCount(Math.floor(counter.val)),
    });

    // Name reveal
    tl.fromTo(
      nameRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      0.3
    );

    // Slide out
    tl.to(preloaderRef.current, {
      yPercent: -100,
      duration: 1,
      ease: 'power4.inOut',
      delay: 0.2,
    });

    tl.to(
      overlayRef.current,
      {
        yPercent: -100,
        duration: 0.8,
        ease: 'power4.inOut',
      },
      '-=0.6'
    );

    return () => tl.kill();
  }, [onComplete]);

  return (
    <>
      <div ref={preloaderRef} className="preloader">
        <div className="preloader__content">
          <p ref={nameRef} className="preloader__name">
            Dharma Ksatria Gunawan
          </p>
          <div className="preloader__counter">
            <span ref={counterRef} className="preloader__number">
              {count}
            </span>
            <span className="preloader__percent">%</span>
          </div>
          <div className="preloader__bar">
            <div
              className="preloader__bar-fill"
              style={{ width: `${count}%` }}
            />
          </div>
        </div>
      </div>
      <div ref={overlayRef} className="preloader-overlay" />
    </>
  );
}
