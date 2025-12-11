import "./style.scss"

const ImpactoSection = () => {
  return (
      <section className="impacto">
        
        <div className="container-impacto-titulo">
          <h2>Nosso Impacto</h2>
          <p>Transformando a saúde de nossa comunidade, um paciente de cada vez</p>
        </div>

        <div className="container-impacto-cards">
          <div className="card-impacto">
            <h3>2,500+</h3>
            <p>Pessoas Atendidas</p>
          </div>
          <div className="card-impacto">
            <h3>150+</h3>
            <p>Profissionais Voluntários</p>
          </div>
          <div className="card-impacto">
            <h3>98%</h3>
            <p>Satisfação dos Pacientes</p>
          </div>
          <div className="card-impacto">
            <h3>5+</h3>
            <p>Anos de Dedicação</p>
          </div>
          
        </div>
      </section>  
  )
}

export default ImpactoSection