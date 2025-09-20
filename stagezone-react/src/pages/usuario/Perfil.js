import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// --- COMPONENTES ---
import Sidebar from '../../components/comp_user/Sidebar';
import Footer from '../../components/comp_user/FooterUser';

// --- ÍCONES SVG ---
// Usando os ícones do seu código original
import { ReactComponent as UserIcon } from '../../iconTcc/sidebar/Perfil.svg';
import { ReactComponent as EmailIcon } from '../../iconTcc/perfil/Email.svg';
import { ReactComponent as CelularIcon } from '../../iconTcc/perfil/celular.svg';
import { ReactComponent as CpfIcon } from '../../iconTcc/perfil/cpf.svg';
import { ReactComponent as CarroIcon } from '../../iconTcc/perfil/carro.svg';
import { ReactComponent as MarcaModeloIcon } from '../../iconTcc/perfil/marca_modelo.svg';

// --- IMAGENS E CSS ---
import carImage from '../../img/impala.jpg';
import './Perfil.css';

// --- COMPONENTES REUTILIZÁVEIS ---

// Componente para exibir dados no layout vertical
const DadoItem = ({ Icon, label, value }) => (
    <div className="dado-item-vertical">
        <label className="dado-label">{label}:</label>
        <div className="dado-valor-container">
            <Icon className="dado-icon" />
            <p>{value}</p>
        </div>
    </div>
);

// Componente para campos de formulário
const FormItem = ({ Icon, label, name, value, onChange }) => (
    <div className="form-group-perfil">
        <label>{label}</label>
        <div className="input-wrapper-perfil">
            <Icon className="input-icon-perfil" />
            <input 
                type="text" 
                name={name} 
                value={value || ''} 
                onChange={onChange} 
            />
        </div>
    </div>
);

// --- COMPONENTE PRINCIPAL ---
const Perfil = () => {
    const navigate = useNavigate();
    const [usuario, setUsuario] = useState(null);
    const [modoEdicao, setModoEdicao] = useState(false);
    const [form, setForm] = useState({});

    useEffect(() => {
        const dadosArmazenados = JSON.parse(localStorage.getItem('usuarioLogado'));
        if (dadosArmazenados?.email) {
            setUsuario(dadosArmazenados);
            setForm(dadosArmazenados);
        } else {
            navigate('/login');
        }
    }, [navigate]);

    const handleSalvar = () => {
        const todosCadastros = JSON.parse(localStorage.getItem('cadastros') || '[]');
        const cadastrosAtualizados = todosCadastros.map(u => 
            u.email === usuario.email ? form : u
        );

        localStorage.setItem('cadastros', JSON.stringify(cadastrosAtualizados));
        localStorage.setItem('usuarioLogado', JSON.stringify(form));

        setUsuario(form);
        setModoEdicao(false);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    if (!usuario) {
        return <div>Carregando...</div>;
    }

    return (
        <div className="perfil-page-container">
            <Sidebar userName={usuario.nome} />

            <main className="perfil-main-content">
                <div className="content-grid">
                    
                    {/* Card de Perfil (Esquerda) */}
                    <div className="card-perfil-card">
                        <h2 className="card-title">Perfil</h2>
                        <header className="perfil-header">
                            <div className="perfil-icon-bg">
                                <UserIcon className="perfil-user-icon" />
                            </div>
                            <h3>{usuario.nome}</h3>
                        </header>

                        {modoEdicao ? (
                            // --- MODO DE EDIÇÃO COM SEUS CAMPOS ---
                            <div className="form-edicao">
                                <div className="dados-grid">
                                    <FormItem Icon={EmailIcon} label="E-mail:" name="email" value={form.email} onChange={handleChange} />
                                    <FormItem Icon={CelularIcon} label="Telefone:" name="telefone" value={form.telefone} onChange={handleChange} />
                                    <FormItem Icon={CpfIcon} label="CPF:" name="cpf" value={form.cpf} onChange={handleChange} />
                                    <FormItem Icon={CarroIcon} label="Placa do Carro:" name="placa" value={form.placa} onChange={handleChange} />
                                    <FormItem Icon={MarcaModeloIcon} label="Marca:" name="marca" value={form.marca} onChange={handleChange} />
                                    <FormItem Icon={MarcaModeloIcon} label="Modelo:" name="modelo" value={form.modelo} onChange={handleChange} />
                                </div>
                                <div className="botoes-edicao">
                                    <button className="btn-salvar" onClick={handleSalvar}>Salvar</button>
                                    <button className="btn-cancelar" onClick={() => setModoEdicao(false)}>Cancelar</button>
                                </div>
                            </div>
                        ) : (
                            // --- MODO DE VISUALIZAÇÃO COM SEUS CAMPOS ---
                            <>
                                <div className="dados-grid">
                                    <DadoItem Icon={EmailIcon} label="E-mail" value={usuario.email} />
                                    <DadoItem Icon={CelularIcon} label="Telefone" value={usuario.telefone} />
                                    <DadoItem Icon={CpfIcon} label="CPF" value={usuario.cpf} />
                                    <DadoItem Icon={CarroIcon} label="Placa do Carro" value={usuario.placa} />
                                    <DadoItem Icon={MarcaModeloIcon} label="Marca" value={usuario.marca} />
                                    <DadoItem Icon={MarcaModeloIcon} label="Modelo" value={usuario.modelo} />
                                </div>
                                <div className="botao-wrapper">
                                    <button className="btn-editar-perfil" onClick={() => setModoEdicao(true)}>
                                        Editar Perfil
                                    </button>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Card de Veículos (Direita) */}
                    <div className="card-veiculos-card">
                        <div className="veiculo-detalhes">
                            <div className="veiculo-texto">
                                <h2 className="card-title">Veículo Cadastrado</h2>
                                <h4 className="veiculo-nome">{usuario.marca} {usuario.modelo}</h4>
                            </div>
                            <img src={carImage} alt={`Foto do ${usuario.modelo}`} className="veiculo-imagem" />
                        </div>
                        <div className="servicos-info">
                            <strong>Serviços realizados:</strong>
                            <ul>
                                <li>Remap da ECU (ganho de potência e torque)</li>
                                <li>Pintura completa (acabamento premium)</li>
                                <li>Modificações personalizadas (performance)</li>
                            </ul>
                        </div>
                    </div>

                </div>
                <Footer />
            </main>
        </div>
    );
};

export default Perfil;