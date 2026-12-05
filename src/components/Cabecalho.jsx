const linksTopo = ["Sócio Gigante", "Shop Vasco", "Ingressos", "Vasco TV", "Vasco App"];

function Cabecalho() {
  return (
    <header className="sticky-top" id="topo">
      <div className="bg-black text-light small py-2">
        <div className="container d-flex gap-3 flex-wrap">
          {linksTopo.map((link) => (
            <a
              key={link}
              href="#topo"
              className="link-light text-decoration-none text-uppercase"
            >
              {link}
            </a>
          ))}
        </div>
      </div>

      <div className="bg-white border-bottom">
        <div className="container d-flex align-items-center py-2">
          <nav className="flex-fill d-flex gap-4 text-uppercase">
            <a href="#historia" className="link-dark text-decoration-none">
              História
            </a>
            <a href="#curiosidades" className="link-dark text-decoration-none">
              Curiosidades
            </a>
          </nav>
          <div className="flex-fill text-center fs-1 lh-1">✠</div>
          <div className="flex-fill text-end">
            <a href="#titulos" className="btn btn-warning">
              Títulos
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Cabecalho;