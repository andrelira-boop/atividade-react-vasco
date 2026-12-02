import "bootstrap/dist/css/bootstrap.min.css";
import Cabecalho from "./components/Cabecalho.jsx";
import CartaoPerfil from "./components/CartaoPerfil.jsx";
import Rodape from "./components/Rodape.jsx";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Cabecalho />
      <main className="flex-grow-1">
        <CartaoPerfil />
      </main>
      <Rodape />
    </div>
  );
}

export default App;