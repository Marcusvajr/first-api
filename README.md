### 1. Listar usuários

**GET** `/usuarios`

Retorna a lista completa de usuários armazenados em memória.


```json
[
  {
    "id": "algum-id",
    "nome": "Marcus",
    "email": "marcus@example.com"
  }
]
```

### 2. Adicionar usuário

**POST** `/usuarios`

Corpo da requisição (JSON):

```json
{
  "nome": "Marcus Vinicius",
  "email": "marcus@example.com"
}
```

Respostas possíveis:

- `201 Created` se o usuário for cadastrado com sucesso.
- `400 Bad Request` se o corpo estiver ausente ou inválido.


### 3. Remover usuário

**DELETE** `/usuarios/:id`

Remove um usuário pelo `id`.

Exemplo:

- **DELETE** `/usuarios/123`

Respostas possíveis:

- `204 No Content` se o usuário for removido.
- `404 Not Found` se o usuário não existir.
