import http from "node:http";

import { routes } from "./routes.js";
import { json } from "./middlewares/json.js";
import { extractQueryParams } from "./utils/extract-query-params.js";

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  await json(req, res);

  const route = routes.find((route) => {
    return route.method === method && route.path.test(url);
  });

  if (!route) {
    res.writeHead(404);
    return res.end(JSON.stringify({ mensagem: "Rota não encontrada." }));
  }

  const routeParams = url.match(route.path)?.groups ?? {};
  const { query, ...params } = routeParams;

  req.params = params;
  req.query = extractQueryParams(query);

  return route.handler(req, res);
});

const PORT = 3333;

server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
