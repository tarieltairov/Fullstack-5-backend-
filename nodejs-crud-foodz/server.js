// 401 - не авторизован
// 404 - not found

const http = require('http');
const { handleFoodzRoutes } = require('./routes/foodz.routes');
const port = 3000;

const server = http.createServer(async (req, res) => {
  // настройка того, откуда могут к нам стучаться
  res.setHeader('Access-Control-Allow-Origin', '*');

  // настройка того,
  // какие методы запросов можно использовать
  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  );

  // Настройка отправки в headers ответа доп информация "Content-Type"
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  //preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.url.startsWith('/foodz')) {
    return handleFoodzRoutes(req, res);
  }

  // Обработка всех остальных несуществующих роутов (эндпоинтов)
  res.writeHead(404, { ContentType: 'application/json' });
  res.end(JSON.stringify({ message: 'Route not found' }));
});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
