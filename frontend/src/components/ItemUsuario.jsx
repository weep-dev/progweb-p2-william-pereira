// Uma linha da tabela. Só lê as props e avisa o pai quando clicam em Remover.
export default function ItemUsuario({ usuario, onRemover }) {
  return (
    <tr>
      <td>{usuario.id}</td>
      <td>{usuario.nome}</td>
      <td>{usuario.email}</td>
      <td className="text-end">
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onRemover(usuario)}
        >
          Remover
          {/* O leitor de tela diz de quem é o botão. */}
          <span className="visually-hidden"> {usuario.nome}</span>
        </button>
      </td>
    </tr>
  );
}
