function Rodape() {
  return (
    <footer className="bg-black text-white py-4 border-top border-secondary">
      <div className="container">
        <div className="row g-3">
          <div className="col-md-4">
            <h4 className="titulo-vasco fs-3">✠ Vasco da Gama</h4>
            <p className="text-secondary mb-0">Orgulho do Gigante da Colina.</p>
          </div>
          <div className="col-md-4">
            <h4 className="h6 text-uppercase texto-ouro">Links</h4>
            <a
              className="link-light"
              href="https://vasco.com.br/"
              target="_blank"
              rel="noreferrer"
            >
              Site oficial do clube
            </a>
          </div>
          <div className="col-md-4">
            <h4 className="h6 text-uppercase texto-ouro">Atividade</h4>
            <p className="text-secondary mb-0">Desenvolvimento Web · React JS + Bootstrap</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Rodape;