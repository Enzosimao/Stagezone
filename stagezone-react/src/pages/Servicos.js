import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// --- Imagens para os cards ---
import performanceImg from '../img/gtr2.jpg';
import esteticaImg from '../img/gtr.jpg'; 
import manutencaoImg from '../img/istockphoto-1273682054-612x612.jpg';

// --- Ícones para os cantos dos cards ---
import { ReactComponent as PerformanceIcon } from '../iconTcc/Servicos/performace.svg';
import { ReactComponent as EsteticaIcon } from '../iconTcc/Servicos/estetica.svg';
import { ReactComponent as ManutencaoIcon } from '../iconTcc/Servicos/manutencao.svg';

import './Servicos.css';

// Dados dos serviços com textos detalhados
const servicosData = [
    {
        image: performanceImg,
        title: "Melhora de Performance",
        subtitle: "Desperte o Verdadeiro Potencial do Seu Carro!",
        description: "Na StageZone, entendemos que para alguns, dirigir não é apenas um meio de transporte, é uma paixão, uma experiência. Se você sente que seu carro tem mais a oferecer, mas ainda não atingiu seu limite, nosso serviço de Melhora de Performance é o que você precisa.",
        points: [
            "Resposta Instantânea: Sinta a força e a agilidade a cada toque no acelerador.",
            "Controle Absoluto: Maior estabilidade, frenagem precisa e uma dirigibilidade que o conecta à estrada.",
            "Trilha Sonora Perfeita: Tenha o prazer de dirigir com um carro que responde aos seus comandos com precisão cirúrgica e um ronco que faz o coração vibrar."
        ],
        Icon: PerformanceIcon,
        isReversed: false,
    },
    {
        image: esteticaImg,
        title: "Estética Externa e Interna",
        subtitle: "A Arte da Perfeição Automotiva",
        description: "Seu carro é uma extensão da sua personalidade. Na StageZone, tratamos cada veículo como uma obra de arte, aplicando técnicas de detalhamento de ponta para criar um acabamento impecável que atrai olhares por onde passa.",
        points: [
            "Pintura Premium e Vitrificação: Cores vibrantes e proteção duradoura com os melhores compostos do mercado.",
            "Body Kits e Customização: Instalação de para-choques, saias, e aerofólios para um visual agressivo e único.",
            "Interior de Luxo: Revestimento em couro, Alcantara, e detalhes em fibra de carbono para um cockpit sofisticado."
        ],
        Icon: EsteticaIcon,
        isReversed: true,
    },
    {
        image: manutencaoImg,
        title: "Manutenções em Geral",
        subtitle: "Confiabilidade e Precisão em Cada Componente",
        description: "Um carro de alta performance exige manutenção à altura. Nossa equipe de especialistas utiliza ferramentas de diagnóstico avançadas e peças de alta qualidade para garantir que seu veículo opere com máxima segurança e eficiência.",
        points: [
            "Revisão Completa: Checagem e substituição de fluidos, filtros, freios e suspensão seguindo padrões rigorosos.",
            "Diagnóstico Eletrônico: Identificação precisa de falhas em sistemas de injeção, ABS, e eletrônica embarcada.",
            "Preparação para Pista (Track Day): Ajustes finos de geometria, suspensão e freios para o melhor tempo na pista."
        ],
        Icon: ManutencaoIcon,
        isReversed: false,
    }
];

// Componente para um card de serviço individual
const ServicosCard = ({ servico }) => {
    const { image, title, subtitle, description, points, Icon, isReversed } = servico;
    const cardClass = isReversed ? "servicos-card reversed" : "servicos-card";

    return (
        <div className={cardClass}>
            <div className="servicos-image-container">
                <img src={image} alt={title} className="servicos-image" />
            </div>
            <div className="servicos-text-container">
                <h3 className="servicos-title">{title} – <span className="servicos-subtitle">{subtitle}</span></h3>
                <p className="servicos-description">{description}</p>
                <ul className="servicos-points">
                    {points.map((point, index) => (
                        <li key={index}>{point}</li>
                    ))}
                </ul>
            </div>
            <div className="servicos-corner-icon">
                <Icon />
            </div>
        </div>
    );
};


const Servicos = () => {
    return (
        <div className="servicos-page">
            <Header />
            <main className="servicos-main">
                <div className="servicos-container">
                    {servicosData.map((servico, index) => (
                        <ServicosCard key={index} servico={servico} />
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Servicos;