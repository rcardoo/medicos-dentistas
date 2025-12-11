import "./style.scss"

const MissaoSection = () => {
  return (
      <section className="missao">
        
        <div className="container-missao-titulo">
          <h2>Nossa Missão</h2>
          <p>Transformar vidas através do acesso universal a saúde de qualidade</p>
        </div>

        <div className="container-missao-cards">
          <div className="card-missao">
            <h3>Acesso Equitativo</h3>
            <p>Garantir que todos tenham acesso a cuidados de saúde de qualidade, independentemente de sua condição financeira.</p>
          </div>
          <div className="card-missao">
            <h3>Comunidade Forte</h3>
            <p>Construir uma rede de profissionais de saúde dedicados a servir com compaixão e profissionalismo.</p>
          </div>
          <div className="card-missao">
            <h3>Bem-estar Total</h3>
            <p>Oferecer atendimento integral em medicina geral e odontologia para melhorar a qualidade de vida.</p>
          </div>
          
        </div>
      </section>
  )
}

export default MissaoSection