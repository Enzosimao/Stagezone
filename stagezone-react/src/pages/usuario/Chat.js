import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/comp_user/Sidebar';
import Footer from '../../components/comp_user/FooterUser';
import { ReactComponent as AttendantIcon } from '../../iconTcc/sidebar/Perfil.svg';
import { ReactComponent as SendIcon } from '../../iconTcc/chat/enviar.svg';
import './Chat.css';

const Chat = () => {
    const [, setUserName] = useState('Usuário');
    const navigate = useNavigate();
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef(null);

    // Efeito para buscar dados do usuário logado
    useEffect(() => {
        const loggedUser = JSON.parse(localStorage.getItem('usuarioLogado'));
        if (loggedUser && loggedUser.nome) {
            setUserName(loggedUser.nome);
        } else {
            navigate('/login');
        }
    }, [navigate]);

    // Efeito para rolar para a última mensagem
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);


    // Função para enviar uma nova mensagem
    const handleSendMessage = () => {
        if (inputValue.trim() === '') return;

        const newMessage = {
            id: messages.length + 1,
            text: inputValue,
            sender: 'user',
        };

        setMessages([...messages, newMessage]);
        setInputValue('');
    };

    // Função para lidar com a tecla "Enter"
    const handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            handleSendMessage();
        }
    };

    return (
        <div className="chat-page-container">
            <Sidebar />
            <main className="chat-main-content">
                <div className="chat-content-wrapper">
                    <div className="chat-window">
                        <div className="chat-header">
                            <div className="attendant-icon-bg">
                                <AttendantIcon className="attendant-icon" />
                            </div>
                            <span className="attendant-name">Atendente</span>
                        </div>

                        {/* O corpo do chat agora engloba as mensagens e a área de input */}
                        <div className="chat-body">
                            <div className="messages-container">
                                {messages.map((msg) => (
                                    <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
                                        <div className={`message-bubble ${msg.sender}`}>
                                            <p>{msg.text}</p>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>

                            <div className="chat-input-area">
                                <input
                                    type="text"
                                    placeholder="Digite sua mensagem..."
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                />
                                <div className="send-button" onClick={handleSendMessage}>
                                    <SendIcon className="send-icon" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </main >
        </div >
    );
};

export default Chat;
