import React from 'react';
import cvImage from '../../assets/images/my_cv.webp';
import './CVPage.scss';

export const CVPage: React.FC = () => {
  return (
    <section className="cv-container">
      <a className="download-cv-button" href="/my_cv.pdf" download>
        Download .pdf
      </a>
      <img className="cv-image" src={cvImage} alt="CV of Artsiom Sauchuk" />
      <a className="download-cv-button" href="/my_cv.pdf" download>
        Download .pdf
      </a>
    </section>
  );
};
