import { useState, useEffect } from 'react';

function Inicio({ servico, abrirPagina }) {
  const [total, setTotal] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    servico
      .listar()
      .then((dados) => setTotal(dados.length))
      .catch(() =>
        setErro(
          'Não foi possível conectar à API. Verifique se o json-server está ligado.'
        )
      );
  }, [servico]);

  return (
    <section className="pagina">
      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}

      <h2>Bem-vindo à Lista de Jogos!</h2>

      <p>
        Este aplicativo permite cadastrar e organizar os jogos que você possui
        ou já jogou.
      </p>

      <p>
        Jogos cadastrados: <strong>{total === null ? '...' : total}</strong>
      </p>

      <button type="button" onClick={() => abrirPagina('cadastro')}>
        Cadastrar jogo
      </button>
    </section>
  );
}

export default Inicio;
