import React from 'react';
import './Contact.css';
import recetteChoco from '../assets/images/recette.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb, faImage, faCheckCircle } from '@fortawesome/free-solid-svg-icons';

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <h1>L'Activité</h1>
        <div className="contact-content">
          <div className="contact-image">
            <img src={recetteChoco} alt="Profile" />
          </div>
          <div className="contact-text">
            <div className="step">
              <div className="step-header">
              
                <h3>Étape 1 : Idée & Texte</h3>
              </div>
              <p><strong>Action :</strong> L'utilisateur formule son concept (ici, une recette de gâteau au chocolat) en texte descriptif.</p>
              <p>Ce texte précis sert de "prompt" pour l'intelligence artificielle.</p>
            </div>
            <div className="step">
              <div className="step-header">
              
                <h3>Étape 2 : Visualisation par l'IA</h3>
              </div>
              <p><strong>Action :</strong> L'IA interprète le prompt (instructions) textuel et génère une image.</p>
              <p><strong>Résultat :</strong> Une représentation visuelle fidèle à la description (le gâteau au chocolat "fondant" et appétissant).</p>
            </div>
            <div className="summary">
              
              <p>En bref : Transformer vos mots en images grâce à l'IA.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
