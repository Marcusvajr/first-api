import { randomUUID } from "node:crypto";
import { buildRoutePath } from "./utils/build-route-path.js";

const usuarios = [];

export const routes = [
  {
    method: "GET",
    path: buildRoutePath("/usuarios"),
    handler: (req, res) => {
      const { search } = req.query ?? {};

      let resultado = usuarios;

      if (search) {
        const termo = String(search).toLowerCase();
        resultado = usuarios.filter((usuario) =>
          usuario.nome.toLowerCase().includes(termo) ||
          usuario.email.toLowerCase().includes(termo)
        );
      }

      res.writeHead(200);
      return res.end(JSON.stringify(resultado));
    }
  },
  {
    method: "POST",
    path: buildRoutePath("/usuarios"),
    handler: (req, res) => {
      const { body } = req;

      if (!body || !body.nome || !body.email) {
        res.writeHead(400);
        return res.end(JSON.stringify({ mensagem: "Corpo da requisição inválido." }));
      }

      const novoUsuario = {
        id: randomUUID(),
        nome: body.nome,
        email: body.email,
      };

      usuarios.push(novoUsuario);

      res.writeHead(201);
      return res.end(JSON.stringify(novoUsuario));
    }
  },
  {
    method: "DELETE",
    path: buildRoutePath("/usuarios/:id"),
    handler: (req, res) => {
      const { id } = req.params;

      const index = usuarios.findIndex((usuario) => usuario.id === id);

      if (index === -1) {
        res.writeHead(404);
        return res.end(JSON.stringify({ mensagem: "Usuário não encontrado." }));
      }

      usuarios.splice(index, 1);

      res.writeHead(204);
      return res.end();
    }
  },
];
