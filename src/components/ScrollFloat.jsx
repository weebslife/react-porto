import { useEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../reactBits/ScrollFloat.css';

gsap.registerPlugin(ScrollTrigger);

const ScrollFloat = ({
  children,
  scrollContainerRef,
  containerClassName = '',
  textClassName = '',
  animationDuration = 1,
  ease = 'back.inOut(2)',
  scrollStart = 'top 90%',
  scrollEnd = 'bottom center',
  stagger = 0.03
}) => {
  const containerRef = useRef(null);

  // kalau string → split ke span.char
  // kalau bukan → biarin (biar animateSentence / animateWord tetap jalan)
  const splitText = useMemo(() => {
    if (typeof children !== 'string') {
      return children;
    }

    return children.split('').map((char, index) => (
      <span className="char" key={index}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  }, [children]);

  // Responsif Ketika di scroll
  // useEffect(() => {
  //   const el = containerRef.current;
  //   if (!el) return;

  //   const scroller =
  //     scrollContainerRef && scrollContainerRef.current
  //       ? scrollContainerRef.current
  //       : window;

  //   const charElements = el.querySelectorAll('.char');

  //   if (charElements.length === 0) return; 

  //   gsap.fromTo(
  //     charElements,
  //     {
  //       willChange: 'opacity, transform',
  //       opacity: 0,
  //       yPercent: 120,
  //       scaleY: 2.3,
  //       scaleX: 0.7,
  //       transformOrigin: '50% 0%'
  //     },
  //     {
  //       duration: animationDuration,
  //       ease,
  //       opacity: 1,
  //       yPercent: 0,
  //       scaleY: 1,
  //       scaleX: 1,
  //       stagger,
  //       scrollTrigger: {
  //         trigger: el,
  //         scroller,
  //         start: scrollStart,
  //         end: scrollEnd,
  //         scrub: true
  //       }
  //     }
  //   );
  // }, [scrollContainerRef, animationDuration, ease, scrollStart, scrollEnd, stagger]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scroller =
      scrollContainerRef && scrollContainerRef.current
        ? scrollContainerRef.current
        : window;

    // ambil SEMUA .char di dalam, termasuk nested animateSentence/animateWord
    const charElements = el.querySelectorAll('.char');

    if (charElements.length === 0) return;

    gsap.fromTo(
      charElements,
      {
        opacity: 0,
        yPercent: 100,
        scaleY: 1.2,
        scaleX: 0.9,
      },
      {
        opacity: 1,
        yPercent: 0,
        scaleY: 1,
        scaleX: 1,
        duration: animationDuration,
        ease,
        stagger,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: scrollStart,
          end: scrollEnd,
          toggleActions: "play none none reset", 
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      gsap.killTweensOf(charElements);
    };
  }, [scrollContainerRef, animationDuration, ease, scrollStart, scrollEnd, stagger]);

  return (
    <div ref={containerRef} className={`scroll-float ${containerClassName}`}>
      <span className={`scroll-float-text ${textClassName}`}>{splitText}</span>
    </div>
  );
};

export default ScrollFloat;
