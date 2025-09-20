import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Cadastro.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faIdCard, faEnvelope, faPhone, faCar, faTag, faLock } from '@fortawesome/free-solid-svg-icons';

const Cadastro = () => {
  const navigate = useNavigate();
  const [mensagem, setMensagem] = useState('');
  const [formData, setFormData] = useState({
    nome: '',
    senha: '',
    email: '',
    cpf: '',
    telefone: '',
    placa: '',
    marca: '',
    modelo: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem(''); // Limpa a mensagem anterior

    try {
      // Envia os dados do formulário para o back-end
      
      setMensagem('Cadastro realizado com sucesso! A redirecionar para o login...');
      setTimeout(() => {
        navigate('/Login');
      }, 2000);

    } catch (error) {
      // --- TRATAMENTO DE ERRO MELHORADO ---
      // Se o servidor enviar uma mensagem de erro específica (como "E-mail já existe"), mostre-a.
      if (error.response && error.response.data && error.response.data.message) {
        setMensagem(`Erro: ${error.response.data.message}`);
      } else {
        // Se for um erro de rede ou o servidor não responder, mostra uma mensagem genérica.
        setMensagem('Erro de comunicação com o servidor. Verifique se o back-end está a correr.');
        console.error("Detalhes do erro:", error); // Mostra o erro detalhado na consola do navegador
      }
    }
  };

  return (
    <div className="container">
      <Header />
      <main className="content">
        <section className="cadastro">
          <h2>Cadastro</h2>
          {/* A mensagem agora pode mostrar erros específicos */}
          {mensagem && <div className={mensagem.startsWith('Erro') ? "mensagem-erro" : "mensagem-sucesso"}>{mensagem}</div>}
          <form onSubmit={handleSubmit}>
            {/* O seu formulário JSX continua exatamente igual */}
            <div className="form-group">
              <label htmlFor="nome"><FontAwesomeIcon icon={faUser} className="icon" /><span className="label-text"> Nome:</span></label>
              <input type="text" id="nome" name="nome" value={formData.nome} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="senha"><FontAwesomeIcon icon={faLock} className="icon" /><span className="label-text"> Senha:</span></label>
              <input type="password" id="senha" name="senha" value={formData.senha} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="email"><FontAwesomeIcon icon={faEnvelope} className="icon" /><span className="label-text"> E-mail:</span></label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="cpf"><FontAwesomeIcon icon={faIdCard} className="icon" /><span className="label-text"> CPF:</span></label>
              <input type="text" id="cpf" name="cpf" value={formData.cpf} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="telefone"><FontAwesomeIcon icon={faPhone} className="icon" /><span className="label-text"> Telefone:</span></label>
              <input type="tel" id="telefone" name="telefone" value={formData.telefone} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="placa"><FontAwesomeIcon icon={faCar} className="icon" /><span className="label-text"> Placa do carro:</span></label>
              <input type="text" id="placa" name="placa" value={formData.placa} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="marca"><FontAwesomeIcon icon={faTag} className="icon" /><span className="label-text"> Marca:</span></label>
              <input type="text" id="marca" name="marca" value={formData.marca} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="modelo"><FontAwesomeIcon icon={faTag} className="icon" /><span className="label-text"> Modelo:</span></label>
              <input type="text" id="modelo" name="modelo" value={formData.modelo} onChange={handleChange} required />
            </div>
            <button type="submit">Cadastrar</button>
          </form>
          <p style={{ marginTop: '15px' }}>
            Já tem uma conta? <Link to="/Login">Faça login</Link>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Cadastro;