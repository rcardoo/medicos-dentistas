import "./style.scss"

const Form = () => {
  return (
    <section className="form-container">
      <div className="form-card">
        <h2>Inscrição para Voluntários</h2>

        <form>
          <h4>Dados Pessoais</h4>

          <div className="row">
            <input type="text" placeholder="Seu Nome *" />

            <input type="email" placeholder="Seu Email *" />
          </div>

          <input type="text" placeholder="Seu Telefone *" />

          <h4>Mensagem Adicional</h4>

          <textarea placeholder="Conte-nos porque você quer ser voluntário..." />

          <p className="info-text">
            Entraremos em contato para mais informações
          </p>

          <button type="button" className="btn-submit">
            Enviar Inscrição
          </button>
        </form>
      </div>
    </section>
  )
}

export default Form