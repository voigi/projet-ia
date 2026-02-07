import React, { useState } from 'react';
import { projects } from '../data/projects.js';
import Card from './Card';
import './ProjectList.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInfoCircle } from '@fortawesome/free-solid-svg-icons';

const projectIds = [1, 2, 3];

const ProjectList = () => {
  const [hoveredProjectId, setHoveredProjectId] = useState(null);

  const handleMouseOver = (id) => {
    setHoveredProjectId(id);
  };

  const handleMouseOut = () => {
    setHoveredProjectId(null);
  };

  return (
    <section id="container-w" className="project-list-section">
      <div className="project-list-overlay"></div>
      <div className="project-list-container">
        <h1>Différentes façons d'utiliser l'IA</h1>

        <div className="info-message">
          <FontAwesomeIcon icon={faInfoCircle} className="info-icon" /> L'intelligence artificielle est un outil d'aide : elle ne remplace pas l'esprit critique ni la créativité humaine.
        </div>

        <div className="project-list-grid">
          {projectIds.map((id, index) => (
            <Card
              key={id}
              name={projects.find((p) => p.id === id).name}
              text={projects.find((p) => p.id === id).text}
              source={projects.find((p) => p.id === id).image}
              link={projects.find((p) => p.id === id).lien}
              tech={projects.find((p) => p.id === id).techno}
              tech_2={projects.find((p) => p.id === id).techno_2}
              tech_3={projects.find((p) => p.id === id).techno_3}
              onMouseOver={() => handleMouseOver(id)}
              onMouseOut={handleMouseOut}
              style={{ animationDelay: `${index * 100}ms` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectList;
