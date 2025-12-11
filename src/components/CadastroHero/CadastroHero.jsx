import "./style.scss"

const CadastroHero = () => {
  return (
    <section className="cadastro-hero">
      <div className="cadastro-titulo">
        <h1>Seja Voluntário</h1>
        <p>Junte-se a nós e faça a diferença na vida de pessoas que precisam</p>
      </div>
      <div className="cadastro-cards">
        <div className="cadastro-card">
          <h2>Impacto Social</h2>
          <p>Contribua para causas importantes e ajude a transformar vidas.</p>
        </div>
        <div className="cadastro-card">
          <h2>Crescimento Pessoal</h2>
          <p>Desenvolva habilidades e cresça profissionalmente</p>
        </div>
        <div className="cadastro-card">
          <h2>Comunidade</h2>
          <p>Faça parte de uma rede de profissionais comprometidos</p>
        </div>
      </div>
    </section>
  )
}

export default CadastroHero