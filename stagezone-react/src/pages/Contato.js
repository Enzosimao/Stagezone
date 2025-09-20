import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faComment } from '@fortawesome/free-solid-svg-icons';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Contato.css';

const Contact = () => {
  return (
    <div className="contact-container">
      <Header />
      <main className="contact-content-wrapper">
        <section className="contato-form-card">
          <h2>Contato</h2>
          <form>
            <div className="contact-form-group">
              <label htmlFor="nome">
                <FontAwesomeIcon icon={faUser} className="contact-icon" />
                <span className="contact-label-text"> Nome:</span>
              </label>
              <input type="text" id="nome" name="nome" required />
            </div>
            <div className="contact-form-group">
              <label htmlFor="email">
                <FontAwesomeIcon icon={faEnvelope} className="contact-icon" />
                <span className="contact-label-text"> E-mail:</span>
              </label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="contact-form-group">
              <label htmlFor="mensagem">
                <FontAwesomeIcon icon={faComment} className="contact-icon" />
                <span className="contact-label-text"> Mensagem:</span>
              </label>
              <textarea id="mensagem" name="mensagem" required></textarea>
            </div>
            <button type="submit">Enviar</button>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;