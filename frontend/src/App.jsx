import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormUsuario from './components/FormUsuario.jsx';
import ListaUsuarios from './components/ListaUsuarios.jsx';
import { usuariosIniciais } from './data/usuarios.js';
import { prepararUsuario } from './services/usuarioRegras.js';

export default function App() {
  // O estado mora aqui porque o formulário e a lista precisam dele.
  const [usuarios, setUsuarios] = useState(usuariosIniciais);
  const [aviso, setAviso] = useState(null); // null ou { tipo, texto }

  // Devolve true se cadastrou, para o formulário saber se pode limpar.
  function cadastrar(campos) {
    try {
      const dados = prepararUsuario(campos);
      if (usuarios.some((u) => u.email === dados.email)) {
        throw new Error('Já existe um usuário com este e-mail.');
      }
      const id = Math.max(0, ...usuarios.map((u) => u.id)) + 1;
      setUsuarios([...usuarios, { id, ...dados }]); // array novo
      setAviso({ tipo: 'sucesso', texto: `usuário ${dados.nome} cadastrado.` });
      return true;
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
      return false;
    }
  }

  function remover(usuario) {
    if (!confirm(`Remover ${usuario.nome}?`)) return;
    setUsuarios(usuarios.filter((u) => u.id !== usuario.id)); // array novo
    setAviso({ tipo: 'sucesso', texto: `usuário ${usuario.nome} removido.` });
  }

  return (
    <>
      <Cabecalho titulo="FitPlan" subtitulo="Gerenciamento de usuários e treinos" />
      <main className="container">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-form" className="h5 mb-0">Novo usuário</h2>
              </div>
              <div className="card-body">
                <FormUsuario onCadastrar={cadastrar} />
              </div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-lista" className="h5 mb-0">
                  Usuários ({usuarios.length})
                </h2>
              </div>
              <div className="card-body">
                <ListaUsuarios usuarios={usuarios} onRemover={remover} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
