// As mesmas validações do usuarioService.js do Projeto 1. Sem React.
export function prepararUsuario({ nome, email }) {
  const dados = {
    nome: (nome ?? '').trim(),
    email: (email ?? '').trim(),
  };
  if (!dados.nome) throw new Error('Informe o nome do usuário.');
  if (!dados.email) throw new Error('Informe o e-mail do usuário.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) {
    throw new Error('Informe um e-mail válido, como nome@exemplo.com.');
  }
  return dados;
}
