import React, { useEffect, useRef, useState } from 'react';
import './Bio.css';
import logo_ia from '../assets/images/logo.png';
import ia_reflexion from '../assets/images/ia-reflexion.jpg';



function Bio() {
  const [isVisible, setIsVisible] = useState(false);
  const bioRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
      }
    );

    if (bioRef.current) {
      observer.observe(bioRef.current);
    }

    return () => {
      if (bioRef.current) {
        observer.unobserve(bioRef.current);
      }
    };
  }, []);

  return (
    <section
      id="bio"
      ref={bioRef}
      className={`bio-container ${isVisible ? 'visible' : ''}`}
    >
      <div className="bio-content">
        <div className="bio-text">
          <div className="bio-image-round-container">
            <img src= {logo_ia} alt="Profile" className="bio-image-round" />
          </div>
          <h1 className="bio-title">L'inteligence Artificielle c'est quoi ?</h1>
          <p>
            

L’intelligence artificielle désigne l’ensemble des théories, méthodes et systèmes informatiques visant à reproduire ou à simuler certaines capacités cognitives humaines, telles que la perception, l’apprentissage, le raisonnement, la prise de décision et la résolution de problèmes.


           </p>
        </div>
      </div>
    </section>
  );
}

export default Bio;