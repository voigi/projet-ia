import React, { useState } from "react";
import "../components/Card.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSyncAlt } from '@fortawesome/free-solid-svg-icons';
import { projects } from "../data/projects";

function Card(props) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = (e) => {
    e.preventDefault(); // Prevent default link behavior
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="card-flip-container" style={props.style}>
      <div className={`card ${isFlipped ? 'flipped' : ''}`}>
        <div className="card-front">
          <div
            className="card-content-front"
            style={{ backgroundImage: `url(${props.source})` }}
            onMouseOver={props.onMouseOver}
            onMouseOut={props.onMouseOut}
          >
          </div>
          <div className="flip-icon-front" onClick={handleFlip}>
            <FontAwesomeIcon icon={faSyncAlt} />
          </div>
        </div>
        <div className="card-back">
          <div className="card-content-back">
            <h3>{props.name}</h3>
            <p>
             {props.text}
            </p>
          </div>
          <div className="flip-icon-back" onClick={handleFlip}>
            <FontAwesomeIcon icon={faSyncAlt} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
