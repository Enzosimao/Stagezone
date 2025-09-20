import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Importando os novos ícones como imagens
import QualidadeIcon from '../iconTcc/Home/qualidade.png';
import EquipeIcon from '../iconTcc/Home/Equipamentos.png';
import AtendimentoIcon from '../iconTcc/Home/Atendimento.svg';

import heroImage from '../img/Porche.jpg';
import './Home.css';

// Componente para o efeito de digitação palavra por palavra
const TypingEffect = ({ text }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    const words = text.split(' ');
    setDisplayedText('');

    const interval = setInterval(() => {
      setDisplayedText((prev) => {
        const nextWordIndex = prev.split(' ').filter(Boolean).length;
        if (nextWordIndex < words.length) {
          return `${prev} ${words[nextWordIndex]}`;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, 120);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <p className="mission-full-text">
      {displayedText.trim().split(' ').map((word, index) => (
        <span key={index} className="word-span">
          {word}
        </span>
      ))}
    </p>
  );
};

// Dados das vantagens com os novos ícones
const advantagesData = [
  {
    icon: QualidadeIcon,
    title: "Qualidade Garantida",
    description:
      "Só trabalhamos com peças originais e produtos premium, assegurando durabilidade e confiança."
  },
  {
    icon: EquipeIcon,
    title: "Equipe Especializada",
    description:
      "Profissionais apaixonados e com vasta experiência em veículos de alta performance."
  },
  {
    icon: AtendimentoIcon,
    title: "Atendimento Sob Medida",
    description:
      "Cada projeto é único. Escutamos seus desejos e criamos soluções totalmente personalizadas."
  }
];

const Home = () => {
  const [expanded, setExpanded] = useState(false);
  const missionText = "Na STAGEZONE, cada carro é mais que uma máquina — é uma extensão da sua personalidade. Nossa missão é elevar cada veículo a um novo patamar de performance, estilo e exclusividade. Trabalhamos lado a lado com você, oferecendo soluções sob medida que combinam tecnologia avançada, design refinado e atenção artesanal aos detalhes. O resultado? Um carro que não apenas impressiona nas ruas e nas pistas, mas que conta a sua história em cada detalhe.";

  return (
    <div className="home-page-wrapper">
      <Header />

      <main className="home-main-content">
        {/* Hero */}
        <section
          className="hero-section"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="hero-overlay"></div>
          <div className="hero-text-container">
            <h1>Desperte o Verdadeiro Potencial do Seu Carro</h1>
            <p>
              Bem-vindo à <strong>STAGEZONE</strong>: onde paixão por carros,
              tecnologia e design se unem para transformar sua máquina em algo
              único.
            </p>
            <Link to="/servicos" className="cta-button">
              Explore Nossos Serviços
            </Link>
          </div>
        </section>

        {/* Missão (interativa) */}
        <section className="mission-reveal-container">
          <div
            className={`mission-content ${expanded ? "expanded" : ""}`}
            onMouseEnter={() => setExpanded(true)}
            onMouseLeave={() => setExpanded(false)}
          >
            <h2 className="mission-short-text">Nossa Missão</h2>
            {expanded && <TypingEffect text={missionText} />}
          </div>
        </section>

        {/* Vantagens (MODIFICADO PARA LAYOUT LADO A LADO) */}
        <section className="advantages-section">
          <div className="advantages-container">
            <h2 className="advantages-title">Por que escolher a STAGEZONE?</h2>
            <div className="advantages-grid">
              {advantagesData.map((item, index) => (
                <div className="advantage-item" key={index}>
                  <img src={item.icon} alt="" className="advantage-icon" />
                  <div className="advantage-text">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;