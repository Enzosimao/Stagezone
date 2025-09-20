import './FooterUser.css';

// IMPORTANTE: Importa seus arquivos SVG como componentes React.
import { ReactComponent as InstagramIcon } from '../../iconTcc/footer/Instagran.svg';
import { ReactComponent as FacebookIcon } from '../../iconTcc/footer/Faceboock.svg';
import { ReactComponent as TwitterIcon } from '../../iconTcc/footer/Vector.svg';

const Footer = () => {
  // ✅ DICA: Defina suas URLs aqui para facilitar a manutenção
  const instagramUrl = 'https://www.instagram.com/_enzosimao';
  const facebookUrl = 'https://www.facebook.com/enzo.simao.397';
  const twitterUrl = '';

  return (
    <footer className="site-footer">
      <div className="footer-content">
        {/* Ícones de Redes Sociais */}
        <div className="social-icons">
          {/* ✅ CORRIGIDO: Adicionada a URL no href */}
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <InstagramIcon className="custom-social-icon" />
          </a>
          
          {/* ✅ CORRIGIDO: Adicionada a URL no href */}
          <a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FacebookIcon className="custom-social-icon" />
          </a>
          
          {/* ✅ CORRIGIDO: Adicionada a URL no href */}
          <a href={twitterUrl} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <TwitterIcon className="custom-social-icon" />
          </a>
        </div>

        {/* Texto de Copyright */}
        <p className="copyright-text">
          &copy; {new Date().getFullYear()} STAGEZONE. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;