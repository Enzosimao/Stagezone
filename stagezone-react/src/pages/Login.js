import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const cadastros = JSON.parse(localStorage.getItem('cadastros') || '[]');
    const usuarioEncontrado = cadastros.find(
      (usuario) => usuario.email === email && usuario.senha === senha
    );

    if (usuarioEncontrado) {
      localStorage.setItem('usuarioLogado', JSON.stringify(usuarioEncontrado));
      navigate('/UserHome');
    } else {
      setErro('E-mail ou senha incorretos. Verifique ou cadastre-se.');
    } 
  };

  return (
    <div className="login-container">
      <Header />
      <main className="login-content-wrapper">
        <section className="login-card">
          <h2>Login</h2>
          <form onSubmit={handleSubmit}>
            <div className="login-form-group">
              <label htmlFor="email">
                <FontAwesomeIcon icon={faEnvelope} className="login-icon" />
                <span className="login-label-text"> E-mail:</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="login-form-group">
              <label htmlFor="senha">
                <FontAwesomeIcon icon={faLock} className="login-icon" />
                <span className="login-label-text"> Senha:</span>
              </label>
              <input
                type="password"
                id="senha"
                name="senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />
            </div>

            <button type="submit">Entrar</button>
          </form>

          {erro && <p className="login-error-message">{erro}</p>}

          <p className="login-register-link">
            Não tem uma conta? <Link to="/Cadastro">Cadastre-se</Link>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Login;