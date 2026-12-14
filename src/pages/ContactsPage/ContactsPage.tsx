import React from 'react';
import contactsImage from '../../assets/images/mail.webp';
import './ContactsPage.scss';
import { Social } from '../../components/Social/Social';
import { MessageForm } from '../../components/MessageForm/MessageForm';
import { preloadImage } from '../../utils/preloadImage';

preloadImage(contactsImage);

export const ContactsPage: React.FC = () => {
  return (
    <section className="contacts-page-container message2">
      <div className="social-container">
        <img
          className="contacts-image"
          src={contactsImage}
          alt="Project"
          width={400}
          height={400}
        />
        <div className="social-wrapper">
          <Social />
        </div>
      </div>

      <div className="divisor"></div>

      <div className="user-form">
        <h1 className="contacts-header">Contact</h1>
        <p className="contacts-reply">Write about a role or a project.</p>
        <MessageForm />
      </div>
    </section>
  );
};
