import { BiSolidHeartSquare } from "react-icons/bi";
import { FaPhoneAlt, FaMapMarkerAlt} from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

import "./style.scss"

const Footer = () => {
  return (
    <footer>
      <section className="infos">
        <div className="footer-logo">
          <div>
            <BiSolidHeartSquare size={32} color="#00745A" />
            <p>Médicos & Dentistas</p>
          </div>
          <span>Saúde e cuidado sem barreiras para toda comunidade.</span>
        </div>

        <div className="footer-contato">
          <h4>Contato</h4>
          <div>
            <MdOutlineEmail size={20} color="white" />
            <p>contato@medico-dentista.org</p>
          </div>
          <div>
            <FaPhoneAlt size={20} color="white" />
            <p>(11) 3000-0000</p>
          </div>
          <div>
            <FaMapMarkerAlt size={20} color="white" />
            <p>São Paulo, Brasil</p>
          </div>
        </div>

        <div className="footer-sociais">
          <h4>Redes Sociais</h4>
          <p>Facebook</p>
          <p>Instagram</p>
          <p>LinkedIn</p>
        </div>
      </section>
      <p className="footer-direitos">© 2025 Médicos e Dentistas pela Comunidade. Todos os direitos reservados.</p>
    </footer>
  )
}

export default Footer