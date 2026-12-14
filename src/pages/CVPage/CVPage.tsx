import React from 'react';
import cvImage from '../../assets/images/my_cv.webp';
import './CVPage.scss';
import { preloadImage } from '../../utils/preloadImage';

preloadImage(cvImage);

export const CVPage: React.FC = () => {
  return (
    <section className="cv-container">
      <a className="download-cv-button" href="/my_cv.pdf" download>
        Download .pdf
      </a>
      <img
        className="cv-image"
        src={cvImage}
        alt="CV of Artsiom Sauchuk"
        width={1600}
        height={2265}
      />
      <a className="download-cv-button" href="/my_cv.pdf" download>
        Download .pdf
      </a>
    </section>
  );
};
