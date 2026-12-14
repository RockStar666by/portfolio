import React from 'react';
import './HomePage.scss';
import avatar from '../../assets/images/portrait.webp';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  return (
    <>
      <section className="hello-wrapper">
        <div className="hello-container">
          <h1 className="message">Artsiom Sauchuk</h1>
          <p className="description">Game client engineer · Rendering lead</p>
          <Link className="hire-button" to="contacts">
            Get in touch
          </Link>
        </div>
        <div className="avatar-background-circle"></div>
        <img
          className="avatar-image"
          src={avatar}
          alt="Portrait of Artsiom Sauchuk"
        />
      </section>
    </>
  );
};
