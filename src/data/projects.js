import react_img from '../assets/images/react.png';
import node_img from '../assets/images/node.png';
import mongo_img from '../assets/images/mongo.png';
import predictive_image from '../assets/images/ia _predictive.png';
import generative_image from '../assets/images/ia_generative.png';
import traduction_image from '../assets/images/traduction.png';




export const projects = [
    {
      id: 1,
      name: 'IA Générative',
      description: 'Description du projet 1',
      image: generative_image,
      text:'Parce qu’en choisissant d’utiliser l’intelligence artificielle, des milliers de textes et d’images peuvent être générés en un rien de temps. Comment ? En lui demandant comme à un ami l’image ou le texte que tu souhaites de façon spécifique',
      lien:'http://google.fr',
      //techno:react_img,
     /// techno_2: node_img,
      //techno_3: mongo_img
    },
    {
      id: 2,
      name: 'IA Prédictive',
      //description: 'IA Prédictive',
      image: predictive_image,
      text:'Elle ne se contente pas seulement d’exécuter ta demande, elle apprend aussi de tes habitudes et de ton style. Concrètement, ça veut dire qu’elle peut anticiper ce que tu veux avant même que tu le dises grâce à ton historique, tes choix ou tes préférences pour anticiper ce dont tu pourrais avoir besoin.',
      lien:'http://yahoo.fr',
      //techno:react_img,
      //techno_3:mongo_img,
      
    },
    {
      id: 3,
      name: 'IA de traduction',
      //description: 'Description du projet 3',
      text:'Elle ne sert pas qu’à passer du français à l’anglais. Elle peut aussi traduire ton contenu d’un format à un autre. Par exemple : transformer un texte écrit en résumé clair, convertir un discours oral en texte, ou encore expliquer un texte complexe avec des mots simples.',
      image: traduction_image,
      //techno_2: node_img
    }
    
  ];