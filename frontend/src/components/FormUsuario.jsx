import { useState } from 'react';

// Formulário controlado: o valor de cada campo mora no estado.
export default function FormUsuario({ onCadastrar }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');

  function handleSubmit(evento) {
    evento.preventDefault(); // não recarrega a página
    if (onCadastrar({ nome, email })) {
      setNome('');
      setEmail('');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="usr-nome" className="form-label">Nome</label>
        <input
          id="usr-nome"
          type="text"
          className="form-control"
          autoComplete="name"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="usr-email" className="form-label">E-mail</label>
        <input
          id="usr-email"
          type="email"
          className="form-control"
          autoComplete="email"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary">Cadastrar usuário</button>
    </form>
  );
}
