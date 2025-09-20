import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Componentes de Layout
import Sidebar from '../../components/comp_user/Sidebar';
import Footer from '../../components/comp_user/FooterUser';

// Imagens e Ícones
import carBeforeImg from '../../img/impala.jpg'; // Imagem "Antes"
import carAfterImg from '../../img/inpala.png';   // Imagem "Depois"
import graficoRpmImg from '../../img/image 3.png'; // Gráfico de RPM

// CSS
import './ComparativoTecnico.css';

const ComparativoTecnico = () => {
    const navigate = useNavigate();
    const [userName, setUserName] = useState('Usuário');

    useEffect(() => {
        const dados = JSON.parse(localStorage.getItem('usuarioLogado'));
        if (dados) {
            setUserName(dados.nome);
        } else {
            navigate('/login'); 
        }
    }, [navigate]);

    return (
        <div className="comparativo-page-container">
            <Sidebar userName={userName} />

            <main className="comparativo-main-content">
                <div className="content-wrapper-comparativo">

                    {/* --- Card "Antes" --- */}
                    <div className="card-comparativo antes">
                        <h2 className="section-title-main">Antes</h2>
                        <div className="card-body">
                            <img src={carBeforeImg} alt='' className="car-image" />
                            <div className="specs-content">
                                <h3>CONFIGURAÇÃO ORIGINAL</h3>
                                <div className="specs-grid">
                                    {/* Coluna da Esquerda */}
                                    <div className="spec-column">
                                        <div className="spec-group"><h4>Motor:</h4><p>Cilindrada: 6.5L (396 cubic inches)<br />Configuração: V8 Big Block<br />Potência: 325 hp @ 4.800 rpm<br />Torque: 56.7 kgfm @ 3.200 rpm<br />Alimentação: Carburador Rochester Quadrijet 4BBL<br />Ignição: Distribuidor pontual mecânico</p></div>
                                        <div className="spec-group"><h4>Desempenho:</h4><p>0-100 km/h: 7.8 segundos<br />1/4 de milha: 15.4 segundos @ 145 km/h<br />Velocidade máxima: 190 km/h</p></div>
                                        <div className="spec-group"><h4>Pneus/Rodas:</h4><p>Pneus: 215/75 R14 (barriga branca)<br />Rodas: Aço 14x6 polegadas</p></div>
                                    </div>
                                    {/* Coluna da Direita */}
                                    <div className="spec-column">
                                        <div className="spec-group"><h4>Transmissão:</h4><p>Modelo: Turbo Hydramatic 400 (TH400)<br />Tipo: Automática de 3 velocidades<br />Relação final: 3.08:1</p></div>
                                        <div className="spec-group"><h4>Suspensão/Freios:</h4><p>Suspensão dianteira: Independente com molas helicoidais<br />Suspensão traseira: Eixo rígido com molas semi-elípticas<br />Freios: Tambor nas 4 rodas (diâmetro 11 polegadas)</p></div>
                                        <div className="spec-group"><h4>Pesos:</h4><p>Peso total: 1.780 kg<br />Distribuição de peso: 58% frente / 42% traseira</p></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* --- Card "Depois" --- */}
                    <div className="card-comparativo depois">
                        <h2 className="section-title-main_2">Depois</h2>
                        <div className="card-body">
                            <div className="specs-content">
                                <h3>APÓS PREPARAÇÃO</h3>
                                <div className="specs-grid">
                                    {/* Coluna da Esquerda */}
                                    <div className="spec-column">
                                        <div className="spec-group"><h4>Motor:</h4><p>Cilindrada: 6.7L (408 ci - com kit stroker)<br />Configuração: V8 Stroker com bloco escovado<br />Potência: 520cv @ 6.200 rpm<br />Torque: 68.8 kgfm @ 4.000 rpm<br />Alimentação: Injeção eletrônica Holley Sniper EFI<br />Ignição: Sistema digital multifaisca</p></div>
                                        <div className="spec-group"><h4>Desempenho:</h4><p>0-100 km/h: 5.2 segundos<br />1/4 de milha: 12.8 segundos @ 177 km/h<br />Velocidade máxima: 240 km/h</p></div>
                                        <div className="spec-group"><h4>Pneus/Rodas:</h4><p>Pneus dianteiros: 245/45 R17<br />Pneus traseiros: 275/40 R17<br />Rodas: Liga leve 17x8 (frente) e 17x9 (trás)</p></div>
                                    </div>
                                    {/* Coluna da Direita */}
                                    <div className="spec-column">
                                        <div className="spec-group"><h4>Transmissão:</h4><p>Modelo: 4L80E (automática 4 velocidades com overdrive)<br />Conversor de torque: Bloqueável (stall 2.800 rpm)<br />Relação final: 3.55:1</p></div>
                                        <div className="spec-group"><h4>Suspensão/Freios:</h4><p>Suspensão dianteira: Coilovers ajustáveis (sistema QA1)<br />Suspensão traseira: Eixo rígido com sistema 4-link<br />Freios: Discos ventilados (13" frente / 12" trás) com pinças de 4 pistões</p></div>
                                        <div className="spec-group"><h4>Pesos:</h4><p>Peso total: 1.650 kg (com redução em fibra de vidro)<br />Distribuição de peso: 54% frente / 46% traseira</p></div>
                                    </div>
                                </div>
                            </div>
                            <img src={carAfterImg} alt='' className="car-image" />
                        </div>
                    </div>

                    {/* --- Card do Gráfico --- */}
                    <div className="card-comparativo grafico">
                        <h2 className="section-title-grafico">GRÁFICO DE DESEMPENHO COMPARATIVO</h2>
                        <div className="card-body">
                            <div className="grafico-imagem-wrapper">
                                <img src={graficoRpmImg} alt="Gráfico de RPM com múltiplas linhas" className="grafico-imagem" />
                            </div>
                            <div className="grafico-legenda">
                                <p className="legenda-descricao">
                                    Este gráfico apresenta a comparação de valores de uma variável em relação ao RPM (rotações por minuto) usando quatro linhas distintas:
                                </p>
                                <ul className="legenda-lista">
                                    <li><strong>Linha Vermelha (Potência Original):</strong> Representada com um traço sólido e marcadores circulares.</li>
                                    <li><strong>Linha Roxa (Potência Preparada):</strong> Representada com um traço tracejado e marcadores triangulares.</li>
                                    <li><strong>Linha Preta (Torque Original):</strong> Representada com pontos pretos conectados por uma linha pontilhada.</li>
                                    <li><strong>Linha Cinza (Torque Preparado):</strong> Representada com traços e pontos em um padrão cinza claro.</li>
                                </ul>
                                <button className="legenda-botao">Download Ficha Técnica</button>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </main>
        </div>
    );
};

export default ComparativoTecnico;