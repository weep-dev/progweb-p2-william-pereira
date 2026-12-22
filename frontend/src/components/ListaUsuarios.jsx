import ItemUsuario from './ItemUsuario.jsx';

export default function ListaUsuarios({ usuarios, onRemover }) {
  if (usuarios.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        Nenhum usuário ainda. Cadastre o primeiro no formulário.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Usuários cadastrados</caption>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Nome</th>
            <th scope="col">E-mail</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <ItemUsuario key={usuario.id} usuario={usuario} onRemover={onRemover} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
