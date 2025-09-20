    import React, { useState, useEffect } from 'react';
    import { useNavigate } from 'react-router-dom';
    import Sidebar from '../../components/comp_user/Sidebar';
    import Footer from '../../components/comp_user/FooterUser';
    import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
    import { Car, Wrench, DollarSign, UserPlus, ListChecks, Users } from 'lucide-react';
    import './Dashboard.css';

    // Dados do gráfico
    const serviceRevenueData = [
        { servico: "Remap ECU", Valor: 2500 },
        { servico: "Pintura Completa", Valor: 15000 },
        { servico: "Preparação de Motor", Valor: 25000 },
        { servico: "Restauração", Valor: 50000 },
        { servico: "Upgrade de Freios", Valor: 8000 },
        { servico: "Rodas e Pneus", Valor: 12000 },
        { servico: "Sistema de Escapamento", Valor: 7000 },
        { servico: "Interior Premium", Valor: 18000 },
    ];

    // Cards de estatísticas
    const statsCardsData = [
        { id: "faturamento", title: "Orçamento Final", value: "R$ 53.000", icon: <DollarSign /> },
        { id: "servicos", title: "Serviços em Andamento", value: "3", icon: <Wrench /> },
        { id: "veiculos", title: "Veículos Cadastrados", value: "1", icon: <Car /> },
        { id: "clientes", title: "Mensagens Não Lidas", value: "2", icon: <Users /> },
    ];

    // Atividades recentes
    const recentActivities = [
        { id: 1, user: "Admin", vehicle: "Chevrolet Impala 1967", action: "marcou a etapa 'Diagnóstico' como concluída.", icon: <ListChecks /> },
        { id: 2, user: "Você", vehicle: "Chevrolet Impala 1967", action: "enviou uma nova mensagem para o atendente.", icon: <UserPlus /> },
        { id: 3, user: "Admin", vehicle: "Chevrolet Impala 1967", action: "atualizou o status do serviço para 'Em Andamento'.", icon: <Wrench /> },
    ];

    const Dashboard = () => {
        const [userName, setUserName] = useState('Usuário');
        const navigate = useNavigate();

        useEffect(() => {
            const loggedUser = JSON.parse(localStorage.getItem('usuarioLogado'));
            if (loggedUser && loggedUser.nome) {
                setUserName(loggedUser.nome);
            } else {
                navigate('/login');
            }
        }, [navigate]);

        const formatYAxis = (tickItem) => `R$ ${tickItem / 1000}k`;

        return (
            <div className="dashboard-page-container">
                <Sidebar />
                <main className="dashboard-main-content">
                    <div className="dashboard-wrapper-content">
                        <div className="card dashboard-header">
                            <h1>Painel de Controlo</h1>
                            <p>Bem-vindo de volta, {userName}. Aqui está um resumo da sua oficina.</p>
                        </div>

                        <div className="dashboard-grid">
                            <div className="stats-container">
                                {statsCardsData.map((stat) => (
                                    <div key={stat.id} className={`card stat-card stat-card--${stat.id}`}>
                                        <div className="stat-icon">
                                            {stat.icon}
                                        </div>
                                        <div className="stat-info">
                                            <p>{stat.title}</p>
                                            <h3>{stat.value}</h3>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="main-widgets-container">
                                <div className="card chart-card">
                                    <h3>Faturamento por Tipo de Serviço</h3>
                                    <div className="chart-container">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart
                                                className="service-revenue-chart"
                                                data={serviceRevenueData}
                                                margin={{ top: 30, right: -10, left: -10, bottom: -40 }}
                                            >
                                                <CartesianGrid strokeDasharray="3 3" />
                                                <XAxis
                                                    dataKey="servico"
                                                    interval={0}
                                                    height={80}
                                                    angle={0}
                                                    textAnchor="middle"
                                                />
                                                <YAxis tickFormatter={formatYAxis} />
                                                <Tooltip
                                                    wrapperClassName="chart-tooltip-wrapper"
                                                    formatter={(value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)}
                                                />
                                                <Bar dataKey="Valor" barSize={50} animationDuration={1000} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                <div className="card activity-card">
                                    <h3>Atividades Recentes</h3>
                                    <ul className="activity-list">
                                        {recentActivities.map(activity => (
                                            <li key={activity.id} className="activity-item">
                                                <div className="activity-icon">
                                                    {activity.icon}
                                                </div>
                                                <div className="activity-details">
                                                    <p><strong>{activity.user}</strong> {activity.action}</p>
                                                    <span>{activity.vehicle}</span>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <Footer />
                </main>
            </div>
        );
    };

    export default Dashboard;