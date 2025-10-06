import React, { useState, useEffect } from 'react';
import meow from '../assets/img/meow.jpeg';
import pdf from '../assets/documents/adinshobirin-cv.pdf';
import ScrollFloat from '../components/ScrollFloat';
import GlareHover from '../components/GlareHover';
import { animateSentence } from '../utils/animateSentence';
import { animateWord } from '../utils/animateWord';
import AnimatedContent from '../components/AnimatedContent';

const About = () => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const hasAnimation = localStorage.getItem('animationShown');
    const delay = hasAnimation ? 100 : 1600;
    const timer = setTimeout(() => setShowContent(true), delay);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen max-lg:px-4 flex flex-col items-center justify-center pt-24 
                    bg-gradient-to-b from-white to-light-blue 
                    dark:from-slate-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto">
        
        <ScrollFloat
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="top bottom"
          scrollEnd="top top"
          stagger={0.03}
          textClassName="!text-3xl sm:!text-5xl font-bold text-dark dark:text-white mb-8"
        >
          About Me
        </ScrollFloat>

        <div className="flex flex-wrap items-center">
          <div className="about-me sm:flex-1 mb-4">
            
            <ScrollFloat
              animationDuration={1.2}
              ease="back.inOut(2)"
              scrollStart="top bottom"
              scrollEnd="bottom center"
              stagger={0.03}
              textClassName="text-3xl font-semibold text-left text-dark dark:text-white mb-4 leading-relaxed"
            >
              <>
                {animateSentence("I’m a", "a")} 

                <span className="text-blue-600 dark:text-blue-400">
                  {animateWord("Web", "web")} {animateWord("Developer", "dev")}
                </span>

                {animateSentence("with over 3 years of experience in", "c")}

                <span className="text-green-500 dark:text-green-400">
                  {animateWord("web", "web2")}
                </span>

                {animateSentence("and", "e")}

                <span className="text-yellow-400 dark:text-yellow-300">
                  {animateSentence("application development", "appdev")}
                </span>

                {animateSentence(". For more than 2 years, I’ve worked in teams to build", "g")}

                <span className="text-purple-400 dark:text-purple-300">
                  {animateWord("efficient", "eff")}
                </span>

                {animateSentence("and", "i")}

                <span className="text-pink-500 dark:text-pink-400">
                  {animateSentence("scalable digital solutions.", "sca")}
                </span>
              </>
            </ScrollFloat>

            <ScrollFloat textClassName="text-3xl font-medium text-dark dark:text-white mb-4">
              {animateSentence("Let’s", "lets")}
              <span className="text-blue-600 dark:text-blue-400">
                {animateWord("connect", "con")}
              </span>
              {animateSentence("and", "and")}
              <span className="text-pink-600 dark:text-pink-400">
                {animateWord("collaborate!", "col")}
              </span> 🚀
            </ScrollFloat>

            <div className="pdf mt-6">
              <AnimatedContent
                distance={150}
                direction="veritcal"
                reverse={false}
                duration={1.2}
                ease="power3.out"
                initialOpacity={0.2}
                animateOpacity
                scale={1.1}
                threshold={0.2}
                delay={0.3}
                scrollStart="top bottom"
                scrollEnd="top top"
              >
               <a
                href={pdf}
                target="_blank"
                className="flex items-center justify-center gap-2 px-8 py-3 rounded-full 
                            bg-gradient-to-r from-blue-600 via-pink-500 to-green-400 
                            text-white font-semibold 
                            bg-[length:200%_200%] animate-gradient-x 
                            shadow-lg transition-all"
                >
                  Download CV
                </a>
              </AnimatedContent>
            </div>
          </div>

          <div className="about-me sm:flex-1">
            <GlareHover
              glareColor="#ffffff"
              glareOpacity={0.3}
              glareAngle={-30}
              glareSize={300}
              transitionDuration={800}
              playOnce={false}
              className="w-64 float-right rounded-2xl"
            >
              <img src={meow} alt="" className="w-64 float-right rounded-2xl" />
            </GlareHover>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
