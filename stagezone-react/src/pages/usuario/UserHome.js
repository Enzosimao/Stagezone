import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/comp_user/Sidebar';
import Footer from '../../components/comp_user/FooterUser';
import './UserHome.css';

// Importando imagens e ícones
import bannerImg from '../../img/banner.jpg';
import projeto1 from '../../img/gtr2.jpg';
import projeto2 from '../../img/projeto2.jpeg';
import projeto3 from '../../img/projeto3.jpg';
import { Settings, Zap, ShieldCheck, MessageCircle } from 'lucide-react';

const UserHome = () => {
    const [userName, setUserName] = useState('Usuário');
    const navigate = useNavigate();

    useEffect(() => {
        const loggedUser = JSON.parse(localStorage.getItem('usuarioLogado'));
        if (loggedUser && loggedUser.nome) {
            setUserName(loggedUser.nome);
        }
    }, []);

    const projects = [
        { img: projeto1, title: "Projeto GTR-35", description: "Remap ECU, Pintura Completa, Bodykit & Rodas" },
        { img: projeto2, title: "Projeto Civic SI", description: "Remap ECU, Restauração, Pintura Premium" },
        { img: projeto3, title: "Projeto Supra", description: "Pintura Completa, Restauração, Reparação do Motor" },
    ];

    const testimonials = [
        { text: "“Meu carro ficou irreconhecível! A STAGEZONE entregou muito mais do que eu esperava.”", author: "— Elias Simão" },
        { text: "“Serviço rápido, atendimento excelente e resultados profissionais.”", author: "— João Mário" },
    ];

    const services = [
        { icon: <Settings size={32} />, title: "Modificações", description: "Bodykits, rodas, pintura especial e mais." },
        { icon: <Zap size={32} />, title: "Performance", description: "Turbo, reprogramação de ECU e upgrades de motor." },
        { icon: <ShieldCheck size={32} />, title: "Restauração", description: "Do original ao clássico, restauramos seu legado." },
        { icon: <MessageCircle size={32} />, title: "Consultoria", description: "Fale conosco para planear o seu projeto." }
    ];

    return (
        <div className="userhome-page-container">
            <Sidebar />
            <main className="userhome-main-content">
                <div className="content-wrapper">
                    {/* Banner de Boas-Vindas */}
                    <section className="welcome-banner" style={{ backgroundImage: `url(${bannerImg})` }}>
                        <div className="banner-overlay" />
                        <div className="banner-content">
                            <h1>Bem-Vindo, {userName}</h1>
                            <p>Seu estilo. Seu carro. Nossa paixão. Transformamos carros em experiências únicas.</p>
                            <div>
                                <button className="btn-primary" onClick={() => navigate('/orcamentos')}>Criar um Orçamento</button>
                            </div>
                            <div>
                                <button className="btn-secondary" onClick={() => navigate('/servicos')}>  Explorar Serviços</button>
                            </div>
                        </div>
                    </section>

                    {/* Cartões de Serviços Rápidos */}
                    <section className="quick-services-section">
                        <div className="quick-services-grid">
                            {services.map((service, index) => (
                                <div className="service-card" key={index}>
                                    {service.icon}
                                    <h4>{service.title}</h4>
                                    <p>{service.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Projetos Realizados */}
                    <section className="card projects-section">
                        <h2>Projetos Realizados</h2>
                        <div className="projects-grid">
                            {projects.map((p, index) => (
                                <div className="project-card" key={index}>
                                    <img src={p.img} alt={p.title} />
                                    <div className="project-info">
                                        <h4>{p.title}</h4>
                                        <p>{p.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Depoimentos */}
                    <section className="card testimonials-section">
                        <h2>O que os nossos clientes dizem</h2>
                        <div className="testimonials-container">
                            {testimonials.map((t, index) => (
                                <div className="testimonial" key={index}>
                                    <p>{t.text}</p>
                                    <span>{t.author}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
                <Footer />
            </main>
        </div>
    );
};

export default UserHome;