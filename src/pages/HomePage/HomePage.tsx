import React from 'react';
import './HomePage.scss';
import avatar from '../../assets/images/portrait.webp';
import { Link } from 'react-router-dom';
import { preloadRoute } from '../../components/Router/loadRoute';
import { preloadImage } from '../../utils/preloadImage';

preloadImage(avatar);

const warmContacts = () => {
  preloadRoute('/contacts');
};

export const HomePage: React.FC = () => {
  return (
    <>
      <section className="hello-wrapper">
        <div className="hello-container">
          <h1 className="message">Artsiom Sauchuk</h1>
          <p className="description">Game client engineer · Rendering lead</p>
          <Link
            className="hire-button"
            to="contacts"
            onMouseEnter={warmContacts}
            onFocus={warmContacts}
            onTouchStart={warmContacts}
          >
            Get in touch
          </Link>
        </div>
        <div className="avatar-background-circle"></div>
        <img
          className="avatar-image"
          src={avatar}
          alt="Portrait of Artsiom Sauchuk"
          width={500}
          height={500}
        />
      </section>
    </>
  );
};
