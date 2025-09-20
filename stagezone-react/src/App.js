
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // ADICIONADO 'Routes'
import Home from './pages/Home';
import Services from './pages/Servicos';
import Contact from './pages/Contato';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import Perfil from './pages/usuario/Perfil';
import UserHome from './pages/usuario/UserHome'; 
import Orcamentos from './pages/usuario/Orcamentos';
import ComparativoTecnico from './pages/usuario/ComparativoTecnico';
import Chat from './pages/usuario/Chat';
import AcompanhamentoServicos from './pages/usuario/AcompanhamentoServicos';
import Dashboard from './pages/usuario/Dashboard';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicos" element={<Services />} />
        <Route path="/contato" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/userhome" element={<UserHome />} />
        <Route path="/orcamentos" element={<Orcamentos />} />
        <Route path="/ComparativoTecnico" element={<ComparativoTecnico />} />
        <Route path="/Chat" element={<Chat />} />
        <Route path="/AcompanhamentoServicos" element={<AcompanhamentoServicos />} />
        <Route path="/Dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
