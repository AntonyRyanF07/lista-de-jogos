const API_URL =
  'https://vitejsvitexsezt3cu-hm03--3001--9d3f0376.local-credentialless.webcontainer.io/jogos';

function listar() {
  return fetch(API_URL).then((resposta) => {
    if (!resposta.ok) {
      throw new Error('Falha ao buscar jogos.');
    }

    return resposta.json();
  });
}

function criar(jogo) {
  return fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(jogo),
  }).then((resposta) => {
    if (!resposta.ok) {
      throw new Error('Falha ao salvar jogo.');
    }

    return resposta.json();
  });
}

function atualizar(jogo) {
  return fetch(API_URL + '/' + jogo.id, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(jogo),
  }).then((resposta) => {
    if (!resposta.ok) {
      throw new Error('Falha ao alterar jogo.');
    }

    return resposta.json();
  });
}

function excluir(id) {
  return fetch(API_URL + '/' + id, {
    method: 'DELETE',
  }).then((resposta) => {
    if (!resposta.ok) {
      throw new Error('Falha ao excluir jogo.');
    }
  });
}

const jogosService = {
  listar: listar,
  criar: criar,
  atualizar: atualizar,
  excluir: excluir,
};

export default jogosService;
