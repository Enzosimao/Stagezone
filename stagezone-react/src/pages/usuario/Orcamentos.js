import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Componentes de Layout
import Sidebar from '../../components/comp_user/Sidebar';
import Footer from '../../components/comp_user/FooterUser';

// Imagens e Ícones
import carImage from '../../img/impala.jpg'; // Imagem de fallback para o carro

// CSS
import './Orcamentos.css';

const Orcamento = () => {
    const navigate = useNavigate();
    const [userName, setUserName] = useState('Usuário');
    const [vehicleInfo, setVehicleInfo] = useState('Nenhum veículo cadastrado');

    useEffect(() => {
        const dados = JSON.parse(localStorage.getItem('usuarioLogado'));
        if (dados) {
            setUserName(dados.nome);
            if (dados.marca && dados.modelo) {
                setVehicleInfo(`${dados.marca} ${dados.modelo}`);
            }
        } else {
            navigate('/login');
        }
    }, [navigate]);

    return (
        <div className="orcamento-page-container">
            <Sidebar userName={userName} />
            <main className="orcamento-main-content">
                <div className="content-wrapper-orcamento">
                    {/* Seção de Seleção de Veículo */}
                    <div className="card-orcamento Servicos">
                        <h3 className="section-title">Selecione o serviço</h3>
                        <div className="vehicle-selector">
                            <img src={carImage} alt="Veículo do usuário" />
                            <span>{vehicleInfo}</span>
                        </div>
                    </div>

                    {/* Seção de Serviços Requisitados */}
                    <div className="card-orcamento Requisitados">
                        <h3 className="section-title">Serviços Requisitados</h3>
                        <div className="services-grid">
                            <label><input type="checkbox" defaultChecked /> Remap ECU</label>
                            <label><input type="checkbox" defaultChecked /> Pintura Completa</label>
                            <label><input type="checkbox" /> Preparação de Motor</label>
                            <label><input type="checkbox" defaultChecked /> Restauração</label>
                            <label><input type="checkbox" defaultChecked /> Upgrade de Freios</label>
                            <label><input type="checkbox" /> Rodas e Pneus</label>
                            <label><input type="checkbox" defaultChecked /> Sistema de Escapamento</label>
                            <label><input type="checkbox" /> Interior Premium</label>
                        </div>
                    </div>

                    {/* Seção de Orçamento Primário */}
                    <div className="card-orcamento Primário">
                        <h3 className="section-title">Orçamento Primário</h3>
                        <div className="orcamento-details-grid">
                            <div className="orcamento-items">
                                <div className="orcamento-item"><h4>Remap ECU + Injeção Eletrônica</h4><p>Previsão: R$ 10.000 - R$ 12.500</p><p className="item-detail">Itens: Módulo Programável, Bicos Injetores, Bomba Walbro</p></div>
                                <div className="orcamento-item"><h4>Upgrade de Freios</h4><p>Previsão: R$ 7.500 - R$ 9.500</p><p className="item-detail">Itens: Discos Ventilados, Pinças de 6 pistões, Pastilhas de cerâmica</p></div>
                                <div className="orcamento-item"><h4>Sistema de Escapamento</h4><p>Previsão: R$ 5.800 - R$ 7.000</p><p className="item-detail">Itens: Coletores Inox, Abafadores esportivos, Ponteiras duplas</p></div>
                                <div className="orcamento-item"><h4>Restauração Básica</h4><p>Previsão: R$ 20.000 - R$ 25.000</p><p className="item-detail">Itens: Funilaria, preparação para pintura, materiais básicos</p></div>
                            </div>
                            <div className="resumo-orcamento">
                                <h4>RESUMO INICIAL</h4>
                                <table>
                                    <tbody>
                                        <tr><td>Itens</td><td>R$10.000 - 13.000</td></tr>
                                        <tr><td>Freios</td><td>R$7.500 - 9.500</td></tr>
                                        <tr><td>Escapamento</td><td>R$5.800 - 7.000</td></tr>
                                        <tr><td>Restauração</td><td>R$20.000 - 28.000</td></tr>
                                        <tr className="total"><td>Total Final</td><td>R$43.300 - 57.500</td></tr>
                                        <button className="btn-download-orcamento">
                                            download de orçamento
                                        </button>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Seção de Observações */}
                    <div className="card-orcamento Observações">
                        <h3 className="section-title">Observações</h3>
                        <textarea className="observacoes-textarea" placeholder="Adicione aqui qualquer observação ou pedido especial..."></textarea>
                    </div>

                    {/* Seção de Orçamento Final */}
                    <div className="card-orcamento Final">
                        <h3 className="section-title">Orçamento Final</h3>
                        <div className="orcamento-details-grid">
                            <div className="orcamento-items">
                                <div className="orcamento-item"><h4>Remap ECU + Injeção Eletrônica</h4><p>R$ 12.300,00</p><p className="item-detail">Itens: Fueltech 550, Bicos DeatschWerks, Bomba AEM 340LPH</p></div>
                                <div className="orcamento-item"><h4>Upgrade de Freios</h4><p>R$ 9.100,00</p><p className="item-detail">Itens: Discos Brembo 13", Pinças Wilwood, Pastilhas EBC</p></div>
                                <div className="orcamento-item"><h4>Sistema de Escapamento</h4><p>R$ 6.500,00</p><p className="item-detail">Itens: Coletor Inox 8x2, Abafador Magnaflow</p></div>
                                <div className="orcamento-item"><h4>Restauração</h4><p>R$ 25.100,00</p><p className="item-detail">Itens: Funilaria completa, Pintura PPG, Materiais 3M</p></div>
                            </div>
                            <div className="resumo-orcamento">
                                <h4>RESUMO FINAL</h4>
                                <table>
                                    <tbody>
                                        <tr><td>Itens</td><td>R$12.300,00</td></tr>
                                        <tr><td>Freios</td><td>R$9.100,00</td></tr>
                                        <tr><td>Escapamento</td><td>R$6.500,00</td></tr>
                                        <tr><td>Restauração</td><td>R$25.100,00</td></tr>
                                        <tr className="total"><td>Total Final</td><td>R$53.000,00</td></tr>
                                        <button className="btn-download-orcamento">
                                            download de orçamento
                                        </button>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </main>
        </div>
    );
};

export default Orcamento;
