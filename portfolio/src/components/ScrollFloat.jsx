import { useEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './ScrollFloat.css';

gsap.registerPlugin(ScrollTrigger);

const ScrollFloat = ({
  children,
  scrollContainerRef,
  containerClassName = '',
  textClassName = '',
  animationDuration = 1.5,
  ease = 'power3.out',
  scrollStart = 'top 90%',
  stagger = 0.06
}) => {
  const containerRef = useRef(null);

  const splitText = useMemo(() => {
    const text = typeof children === 'string' ? children : '';
    return text.split('').map((char, index) => (
      <span className="char" key={index}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scroller = scrollContainerRef && scrollContainerRef.current ? scrollContainerRef.current : window;

    const charElements = el.querySelectorAll('.char');

    // Ensure all chars start hidden
    gsap.set(charElements, { opacity: 0, y: 40 });

    gsap.to(
      charElements,
      {
        duration: animationDuration,
        ease: ease,
        opacity: 1,
        y: 0,
        stagger: stagger,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: scrollStart,
          once: true,
        }
      }
    );

    // Force refresh after a tick
    ScrollTrigger.refresh();
  }, [scrollContainerRef, animationDuration, ease, scrollStart, stagger]);

  return (
    <span ref={containerRef} className={`scroll-float-inline ${containerClassName}`}>
      <span className={`scroll-float-text-inline ${textClassName}`}>{splitText}</span>
    </span>
  );
};

export default ScrollFloat;
