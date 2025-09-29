import React, { useState, useEffect } from 'react';

const AnimatedGreeting = () => {
  const [currentGreeting, setCurrentGreeting] = useState(0);
  const [shouldSlideUp, setShouldSlideUp] = useState(false);
  const [isTextVisible, setIsTextVisible] = useState(true);

  const [isVisible, setIsVisible] = useState(() => {
    return !localStorage.getItem('animationShown');
  });

  const greetings = [
  'Halo',    
  'Hello',   
  '你好',     
  'こんにちは',
  '안녕하세요', 
  'Bonjour', 
  '¡Hola!',  
  'Ciao',    
  'Guten Tag',
  'XD'    
];


  useEffect(() => {
    const clearStorage = () => {
      localStorage.removeItem('animationShown');
    };

    window.addEventListener('beforeunload', clearStorage);
    window.addEventListener('unload', clearStorage);
    window.addEventListener('pagehide', clearStorage);

    return () => {
      window.removeEventListener('beforeunload', clearStorage);
      window.removeEventListener('unload', clearStorage);
      window.removeEventListener('pagehide', clearStorage);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const greetingInterval = setInterval(() => {
    setCurrentGreeting((prev) => {
      if (prev === greetings.length - 1) {
        clearInterval(greetingInterval);

        setTimeout(() => {
          setIsTextVisible(false);
          setTimeout(() => {
            setShouldSlideUp(true);
            setTimeout(() => {
              setIsVisible(false);
              localStorage.setItem('animationShown', 'true');
            }, 500);
          }, 300);
        }, 300);

        return prev; 
      }
      return prev + 1; 
    });
  }, 300); 

    return () => clearInterval(greetingInterval);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className={`absolute inset-0 bg-black z-20 ${
          shouldSlideUp ? 'animate-slideUp' : ''
        }`}
      />
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className={`text-6xl md:text-8xl font-bold text-white z-30 ${
            !isTextVisible ? 'animate-fadeOut' : ''
          }`}
        >
          {greetings[currentGreeting]}
        </div>
      </div>
    </div>
  );
};

export default AnimatedGreeting;
