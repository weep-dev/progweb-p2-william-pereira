# Protótipo — Projeto 2

Autor: William Pereira de Almeida

## O produto
Um sistema para organizar treinos físicos que permite cadastrar usuários e os treinos de cada um.

## Telas do fluxo principal
1. Lista de usuários
2. Novo usuário (formulário preenchido)
3. Lista com o usuário novo e o aviso de sucesso

## Os três problemas do Projeto 1 que este projeto resolve
| # | Problema (do REL_HEURISTICA.md) | Heurística | Gravidade | Como resolvo |
|---|---|---|---|---|
| 1 | O formulário aceitava e-mail em formato inválido sem avisar | 5 — Prevenção de erros | 2 | Validação no cadastro, com mensagem que mostra um exemplo de e-mail correto |
| 2 | Tabela de treinos sem `scope="col"` nos cabeçalhos | Acessibilidade — estrutura semântica | 2 | `scope="col"` nas tabelas e nome do usuário no botão Remover |
| 3 | Tabela de treinos sem a classe `table`, visualmente diferente da de usuários | 4 — Consistência e padrões | 1 | Mesmo padrão de tabela em todas as listas |

## Wireframe e componentes
![Wireframe no papel](docs/s7/wireframe.jpg)

- Componentes: Cabecalho, Aviso, FormUsuario, ListaUsuarios, ItemUsuario
- Estado e onde ele mora: a lista de usuários e o aviso moram no App; o texto dos campos mora no FormUsuario

## Link do Figma
(em casa: cole aqui o link de compartilhamento)

## Teste com uma pessoa
(em casa: quem testou e dois pontos em que ela travou)
