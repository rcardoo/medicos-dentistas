import { LuStethoscope } from "react-icons/lu";
import Frame from "../../assets/Frame.png";
import "./style.scss"

const HeroSection = () => {
  return (
      <section className="container-hero">
        
        <div className="container-descricao">
          <div className="container-hero-tag">
            <LuStethoscope size={22} />
            <p>Saúde para todos</p>
          </div>
          
          <div className="container-hero-textos">
            <h1>Saúde e cuidado sem barreiras</h1>
            <p>Um projeto dedicado a oferecer atendimento médico e odontológico gratuito para pessoas que mais precisam na nossa comunidade.</p>
          </div>

          <div className="container-hero-btns">
            <button className="btn-primario">Seja Voluntário</button>
            <button className="btn-secundario">Como Ajudar?</button>
          </div>
        </div>

        <img src={Frame} alt="Banner" />
      </section>
  )
}

export default HeroSection