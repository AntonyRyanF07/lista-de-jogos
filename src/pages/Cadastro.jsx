import { useState, useEffect } from 'react';

function Cadastro({ servico }) {
  const [nome, setNome] = useState('');
  const [genero, setGenero] = useState('');
  const [horas, setHoras] = useState('');
  const [zerado, setZerado] = useState(false);
  const [jogos, setJogos] = useState([]);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [salvando, setSalvando] = useState(false);

  function atualizarLista(novaLista) {
    setJogos(novaLista);
  }

  function carregarJogos() {
    setCarregando(true);
    setErro('');

    servico
      .listar()
      .then((dados) => {
        atualizarLista(dados);
      })
      .catch(() => {
        setErro(
          'Não foi possível conectar à API. Verifique se o json-server está ligado.'
        );
      })
      .finally(() => {
        setCarregando(false);
      });
  }

  useEffect(() => {
    carregarJogos();
  }, [servico]);

  function adicionar(e) {
    e.preventDefault();
    setErro('');

    if (!nome.trim() || !genero || horas === '') {
      setErro('Preencha o nome, o gênero e as horas jogadas.');
      return;
    }

    const novoJogo = {
      nome: nome.trim(),
      genero,
      horas: Number(horas),
      zerado,
    };

    setSalvando(true);

    servico
      .criar(novoJogo)
      .then((jogoSalvo) => {
        atualizarLista([...jogos, jogoSalvo]);

        // Limpa os campos depois do envio
        setNome('');
        setGenero('');
        setHoras('');
        setZerado(false);
      })
      .catch(() => {
        setErro(
          'Não foi possível salvar o jogo. Verifique se o json-server está ligado.'
        );
      })
      .finally(() => {
        setSalvando(false);
      });
  }

  function excluir(id) {
    setErro('');

    servico
      .excluir(id)
      .then(() => {
        atualizarLista(jogos.filter((item) => item.id !== id));
      })
      .catch(() => {
        setErro(
          'Não foi possível excluir o jogo. Verifique se o json-server está ligado.'
        );
      });
  }

  function marcar(jogo) {
    setErro('');

    const alterado = {
      ...jogo,
      zerado: !jogo.zerado,
    };

    servico
      .atualizar(alterado)
      .then((salvo) => {
        atualizarLista(
          jogos.map((item) => (item.id === salvo.id ? salvo : item))
        );
      })
      .catch(() => {
        setErro(
          'Não foi possível alterar o jogo. Verifique se o json-server está ligado.'
        );
      });
  }

  return (
    <section className="pagina">
      <h2>Cadastrar jogo</h2>

      {erro && (
        <p className="erro" role="alert">
          {erro}
          <button
            type="button"
            onClick={carregarJogos}
            style={{ marginLeft: '12px' }}
          >
            Tentar novamente
          </button>
        </p>
      )}

      <form onSubmit={adicionar}>
        <div className="campo">
          <label htmlFor="nome">Nome do jogo</label>
          <input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Digite o nome do jogo"
          />
        </div>

        <div className="campo">
          <label htmlFor="genero">Gênero</label>
          <select
            id="genero"
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
          >
            <option value="">Selecione o gênero</option>
            <option value="Aventura">Aventura</option>
            <option value="Ação">Ação</option>
            <option value="RPG">RPG</option>
            <option value="Esporte">Esporte</option>
            <option value="Estratégia">Estratégia</option>
            <option value="Corrida">Corrida</option>
          </select>
        </div>

        <div className="campo">
          <label htmlFor="horas">Horas jogadas</label>
          <input
            id="horas"
            type="number"
            min="0"
            value={horas}
            onChange={(e) => setHoras(e.target.value)}
            placeholder="Digite as horas jogadas"
          />
        </div>

        <label className="checkbox">
          <input
            type="checkbox"
            checked={zerado}
            onChange={(e) => setZerado(e.target.checked)}
          />
          Já zerei
        </label>

        <button type="submit" disabled={salvando}>
          {salvando ? 'Salvando...' : 'Adicionar'}
        </button>
      </form>

      <h2>Jogos cadastrados</h2>

      {carregando && <p>Carregando jogos da API...</p>}

      {!carregando && jogos.length === 0 && !erro && (
        <p>Nenhum jogo cadastrado ainda.</p>
      )}

      <ul>
        {jogos.map((jogo) => (
          <li key={jogo.id}>
            <strong>{jogo.nome}</strong>
            <br />
            Gênero: {jogo.genero}
            <br />
            Horas jogadas: {jogo.horas}
            <br />
            {jogo.zerado ? 'Já zerei' : 'Ainda não zerei'}
            <br />
            <button type="button" onClick={() => marcar(jogo)}>
              {jogo.zerado ? 'Desmarcar' : 'Já zerei'}
            </button>
            <button type="button" onClick={() => excluir(jogo.id)}>
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Cadastro;
