// const fs = require('fs/promises');

// readFile, write, append

// mkdir (make directory) - создание папки

// fs.mkdir('uploads');

// fs.mkdir('storage/images/2026', {
//   recursive: true,
// });

// readdir - чтение содержимого папки
// withFileTypes - настройка чтобы отдавалась вся информация дочернего элемента
// (папка/файл)

// async function readFolder(path) {
//   const result = await fs.readdir(path, { withFileTypes: true });
//   result.forEach((item) => {
//     console.log(item.name);
//   });
// }

// // readFolder('./storage');
// readFolder('./storage/images/2026');

// ---------------------------
// rm/rmdir (remove) - удаление папки

// fs.rmdir('./uploads');

// fs.rm('./storage', { recursive: true, force: true });
// ---------------------------------

// unlink - удаление файла
// fs.unlink('./test.js');

// -----------------------
// stat - информация о файле/папке

// const getFileStat = async () => {
//   const stat = await fs.stat('./document.txt');
//   console.log(stat.size);
//   console.log(stat.isFile());
//   console.log(stat.isDirectory());
// };

// getFileStat();

// ------------------------
// https://dodopizza.kg//

// https://0.0.0.0:3000//

// http - это встроенный модуль для запросов

const http = require('http');

// res - объект ответа
// req - входящим запросом

// endpoint - это конечная точка (отсек/раздел вашего серверо)
// /users - enpoint users
// / - root endpoint

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'GET' && req.url === '/users') {
    const users = [
      { id: 1, name: 'Alex', age: 20 },
      { id: 2, name: 'Sam', age: 25 },
    ];
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(users));
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
