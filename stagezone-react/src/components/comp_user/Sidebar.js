import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Sidebar.css';

// Ícones e Logo
import stageLogo from '../../img/stage.png';
import { ReactComponent as HomeIcon } from '../../iconTcc/sidebar/Home.svg';
import { ReactComponent as PerfilIcon } from '../../iconTcc/sidebar/Perfil.svg';
import { ReactComponent as DashboardIcon } from '../../iconTcc/sidebar/Dashboard.svg';
import { ReactComponent as OrcamentoIcon } from '../../iconTcc/sidebar/Orçamento.svg';
import { ReactComponent as AcompanhamentoIcon } from '../../iconTcc/sidebar/Acompanhamento_de_Servicos.svg';
import { ReactComponent as MensagemIcon } from '../../iconTcc/sidebar/Mensagem.svg';
import { ReactComponent as ComparativoIcon } from '../../iconTcc/sidebar/Comparativo_tecnico.svg';
import { ReactComponent as SairIcon } from '../../iconTcc/sidebar/sair.svg';

// O componente agora recebe props do seu "chefe" (o UserLayout)
const Sidebar = ({ isSidebarCollapsed, toggleSidebar }) => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('Usuário');
  const [userEmail, setUserEmail] = useState('email@exemplo.com');

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (loggedUser) {
      setUserName(loggedUser.nome || 'Usuário');
      setUserEmail(loggedUser.email || 'email@exemplo.com');
    }
  }, []);

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem('usuarioLogado');
    navigate('/login');
  };

  const navItems = [
    { path: "/userhome", icon: <HomeIcon className="sidebar-icon" />, label: "Início" },
    { path: "/perfil", icon: <PerfilIcon className="sidebar-icon" />, label: "Perfil" },
    { path: "/Dashboard", icon: <DashboardIcon className="sidebar-icon" />, label: "Dashboard" },
    { path: "/orcamentos", icon: <OrcamentoIcon className="sidebar-icon" />, label: "Orçamentos" },
    { path: "/AcompanhamentoServicos", icon: <AcompanhamentoIcon className="sidebar-icon" />, label: "Acompanhamento" },
    { path: "/chat", icon: <MensagemIcon className="sidebar-icon" />, label: "Chat" },
    { path: "/ComparativoTecnico", icon: <ComparativoIcon className="sidebar-icon" />, label: "Comparativo" },
  ];

  return (
    // A classe 'collapsed' é adicionada dinamicamente com base na prop
    <aside className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-content">
        <div className="sidebar-header">
          <img src={stageLogo} alt="StageZone Logo" className="sidebar-logo" />
        </div>

        <nav className="sidebar-nav">
          <ul>
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path} title={item.label}>
                  {item.icon}
                  <span className="sidebar-label">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-profile">
            <div className="profile-icon-wrapper">
              <PerfilIcon className="sidebar-icon profile-icon" />
            </div>
            <div className="profile-details">
              <span className="profile-name">{userName}</span>
              <span className="profile-email">{userEmail}</span>
            </div>
            <a href="/login" onClick={handleLogout} title="Sair" className="logout-link">
              <SairIcon className="sidebar-icon" />
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;