const ficha = [
  { rotulo: "Nome oficial", valor: "Club de Regatas Vasco da Gama" },
  { rotulo: "Fundação", valor: "21 de agosto de 1898" },
  { rotulo: "Cidade", valor: "Rio de Janeiro (RJ)" },
  { rotulo: "Estádio", valor: "São Januário" },
  { rotulo: "Apelido", valor: "Gigante da Colina" },
  { rotulo: "Cores", valor: "Preto e branco" },
];

const marcos = [
  { ano: 1898, categoria: "Clube", titulo: "Nasce o clube no Rio de Janeiro e começa no remo" },
  { ano: 1923, categoria: "Futebol", titulo: "Vasco é campeão carioca pela primeira vez" },
  { ano: 1924, categoria: "História", titulo: "Resposta Histórica: o clube recusa excluir jogadores negros e operários" },
  { ano: 1927, categoria: "Estádio", titulo: "São Januário é inaugurado em 21 de abril, com Vasco 3 x 5 Santos" },
  { ano: 1948, categoria: "Futebol", titulo: "Campeão Sul-Americano de Campeões" },
  { ano: 1998, categoria: "Futebol", titulo: "Vasco conquista a Libertadores" },
];

const titulos = [
  { nome: "Libertadores", ano: 1998, detalhe: "Maior conquista continental do clube." },
  { nome: "Sul-Americano de Campeões", ano: 1948, detalhe: "Título continental conquistado em 1948." },
  { nome: "Copa Mercosul", ano: 2000, detalhe: "Título internacional conquistado em 2000." },
  { nome: "Copa do Brasil", ano: 2011, detalhe: "Título nacional conquistado em 2011." },
];

const curiosidades = [
  { titulo: "Expresso da Vitória", texto: "Time montado pelo técnico uruguaio Ondino Viera, que dirigiu o Vasco de 1943 a 1946." },
  { titulo: "Resposta Histórica", texto: "Em 1924, o clube defendeu seus jogadores negros e operários diante da liga." },
  { titulo: "São Januário", texto: "Nome popular do Estádio Vasco da Gama, casa do clube desde 1927." },
];

function CartaoPerfil() {
  return (
    <div>
      <section className="hero text-white d-flex align-items-center">
        <div className="container py-5">
          <div className="texto-ouro text-uppercase mb-2">Futebol · História</div>
          <h1 className="titulo-vasco display-2">Gigante da Colina</h1>
          <p className="lead col-md-6">
            Mais de um século de história, resistência e paixão do Club de Regatas Vasco da Gama.
          </p>
          <a href="#historia" className="btn btn-ouro btn-lg">
            Ler mais
          </a>
        </div>
      </section>

      <section className="bg-white text-dark py-5" id="historia">
        <div className="container">
          <h2 className="titulo-vasco display-5 mb-4">Ficha do clube</h2>
          <div className="row g-3 mb-5">
            {ficha.map((item) => (
              <div key={item.rotulo} className="col-6 col-md-4">
                <div className="border rounded p-3 h-100">
                  <div className="texto-ouro small text-uppercase fw-bold">{item.rotulo}</div>
                  <div className="fs-5">{item.valor}</div>
                </div>
              </div>
            ))}
          </div>

          <h2 className="titulo-vasco display-5 mb-4">Linha do tempo</h2>
          <div className="row g-3">
            {marcos.map((marco) => (
              <div key={marco.ano} className="col-md-6 col-lg-4">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <div className="small text-uppercase text-secondary mb-2">
                      {marco.categoria} | {marco.ano}
                    </div>
                    <p className="fs-5 mb-0">{marco.titulo}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5" id="titulos" style={{ background: "#f5f5f5" }}>
        <div className="container">
          <h2 className="titulo-vasco display-5 text-dark mb-4">Títulos de destaque</h2>
          <div className="row g-3">
            {titulos.map((t) => (
              <div key={t.nome} className="col-sm-6 col-lg-3">
                <div className="card card-topo-ouro border-0 shadow-sm h-100">
                  <div className="card-header bg-dark text-white text-center py-3">
                    <span className="titulo-vasco fs-3">{t.nome}</span>
                  </div>
                  <div className="card-body text-center text-dark">{t.detalhe}</div>
                  <div className="card-footer bg-black text-white text-center fw-bold fs-4">
                    {t.ano}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dark text-white py-5" id="curiosidades">
        <div className="container">
          <h2 className="titulo-vasco display-5 text-center mb-4">Curiosidades do Gigante</h2>
          <div className="row g-3">
            {curiosidades.map((c) => (
              <div key={c.titulo} className="col-md-4">
                <div className="card card-sobre-imagem border-0 text-white h-100 d-flex justify-content-end">
                  <div className="card-body d-flex flex-column justify-content-end">
                    <h3 className="titulo-vasco fs-2">{c.titulo}</h3>
                    <p>{c.texto}</p>
                    <a href="#topo" className="texto-ouro fw-bold text-decoration-none">
                      Voltar ao topo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default CartaoPerfil;