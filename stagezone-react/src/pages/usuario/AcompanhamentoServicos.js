import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/comp_user/Sidebar';
import Footer from '../../components/comp_user/FooterUser';
import carImage from '../../img/inpala.png'; // Usando uma imagem existente como placeholder

// Importando ícones da biblioteca lucide-react
import { CheckCircle2, CircleDot, Wrench, Car, SprayCan, Flag } from 'lucide-react';

import './AcompanhamentoServicos.css';

// Dados mocados para as etapas do serviço
const serviceSteps = [
    {
        id: 1,
        title: "Recebimento do Veículo",
        description: "Seu carro foi recebido em nossa oficina. Iniciamos a inspeção inicial e o check-in.",
        status: "Concluído",
        date: "20/07/2024",
        icon: <Car size={24} />
    },
    {
        id: 2,
        title: "Diagnóstico e Orçamento",
        description: "Equipe técnica realizando o diagnóstico completo para identificar todas as necessidades.",
        status: "Concluído",
        date: "21/07/2024",
        icon: <Wrench size={24} />
    },
    {
        id: 3,
        title: "Execução dos Serviços",
        description: "Mecânicos trabalhando na preparação do motor e customização.",
        status: "Em Andamento",
        date: "25/07/2024",
        icon: <CircleDot size={24} />
    },
    {
        id: 4,
        title: "Pintura e Acabamento",
        description: "Veículo na estufa de pintura para aplicação da nova cor e verniz.",
        status: "Pendente",
        date: "Previsto: 30/07/2024",
        icon: <SprayCan size={24} />
    },
    {
        id: 5,
        title: "Finalização e Testes",
        description: "Realização dos testes de performance e validação de todos os serviços executados.",
        status: "Pendente",
        date: "Previsto: 02/08/2024",
        icon: <CheckCircle2 size={24} />
    },
    {
        id: 6,
        title: "Pronto para Retirada",
        description: "Seu projeto está finalizado! O veículo está pronto para ser retirado.",
        status: "Pendente",
        date: "Previsto: 05/08/2024",
        icon: <Flag size={24} />
    }
];

const AcompanhamentoServicos = () => {
    const [userName, setUserName] = useState('Usuário');
    const [vehicleInfo, setVehicleInfo] = useState({ marca: '', modelo: '' });
    const navigate = useNavigate();

    useEffect(() => {
        const loggedUser = JSON.parse(localStorage.getItem('usuarioLogado'));
        if (loggedUser) {
            setUserName(loggedUser.nome || 'Usuário');
            setVehicleInfo({
                marca: loggedUser.marca || '',
                modelo: loggedUser.modelo || ''
            });
        } else {
            navigate('/login');
        }
    }, [navigate]);

    return (
        <div className="acompanhamento-page-container">
            <Sidebar />
            <main className="acompanhamento-main-content">
                <div className="acompanhamento-content-wrapper">
                    <div className="timeline-card">
                        <div className="timeline-header">
                            <img
                                src={carImage}
                                alt="Carro do cliente"
                                className="timeline-car-img"
                            />
                            <div className="timeline-header-info">
                                <h2>Acompanhamento de Serviço</h2>
                                <h3>{vehicleInfo.marca} {vehicleInfo.modelo}</h3>
                                <p>
                                    Cliente: <strong>{userName}</strong>
                                </p>
                                <p>
                                    Status Geral: <span className="status-geral">Em Andamento</span>
                                </p>
                            </div>
                        </div>

                        <div className="timeline-container">
                            {serviceSteps.map((step) => (
                                <div
                                    key={step.id}
                                    className={`timeline-item ${step.status.toLowerCase().replace(' ', '-')}`}
                                >
                                    <div className="timeline-icon-wrapper">
                                        <div className="timeline-icon">{step.icon}</div>
                                    </div>
                                    <div className="timeline-content">
                                        <h4 className="timeline-title">{step.title}</h4>
                                        <p className="timeline-description">{step.description}</p>
                                        <span className="timeline-date">{step.date}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <Footer />
            </main>
        </div>
    );
};

export default AcompanhamentoServicos;
