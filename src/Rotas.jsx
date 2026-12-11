import { useState } from 'react';
import Inicio from './pages/Inicio';
import Cadastro from './pages/Cadastro';
import jogosService from './services/jogosService';

function Rotas() {
  const [pagina, setPagina] = useState('inicio');

  return (
    <>
      <header className="cabecalho">
        <h1>Lista de Jogos</h1>

        <nav className="menu">
          <button onClick={() => setPagina('inicio')}>Início</button>

          <button onClick={() => setPagina('cadastro')}>Cadastro</button>

          <button onClick={() => setPagina('sobre')}>Sobre</button>
        </nav>
      </header>

      <main>
        {pagina === 'inicio' && (
          <Inicio servico={jogosService} abrirPagina={setPagina} />
        )}

        {pagina === 'cadastro' && <Cadastro servico={jogosService} />}

        {pagina === 'sobre' && (
          <section className="pagina">
            <h2>Sobre o projeto</h2>
            <p>
              Aplicativo desenvolvido para cadastrar e organizar jogos,
              registrar horas jogadas e marcar os jogos que já foram zerados.
            </p>
          </section>
        )}
      </main>
    </>
  );
}

export default Rotas;
