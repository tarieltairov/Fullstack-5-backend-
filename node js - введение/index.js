// console.log('hello node.js');

// console.log(4 + 6);
// ---------------------------
// const { sum } = require('./sum');

// const result = sum(19, 4);
// console.log(result);

// module.exports = {} - нужен чтобы что-то экспортировать из модуля (из файла)
// require(path) - нужен чтобы что-то импортировать из постороннего модуля (файла)

// --------------------------------------------
// Встроенные модули

// os() - этот  модуль предостовляет информацию о системе: платформу, архитектуру, свободная память,
// инфу о CPU (центральный процессор) и пр.

// const os = require('os');

// console.log(os);
// console.log('Платформа', os.platform());
// console.log('всего памяти (байт)', os.totalmem());
// console.log('свободно памяти (байт)', os.freemem());

// -----------------------------------------------------
// fs() - file system: модуль позволяющий читать, записывать файлы, управлять папками и пр.
// 2 API:
// асинхронный (неблокирующий)
// синхронный (блокирующий)

// const fs = require('fs');

// fs.readFile('./text.txt', 'utf-8', (err, data) => {
//   if (err) {
//     console.error('Ошибка чтения файла:', err);
//   } else {
//     console.log(data.length);
//     console.log('Содержимое файла:', data);
//   }
// });

// fs.appendFile('./text.txt', 'Tariel', 'utf8', (err) => {
//   if (err) {
//     console.error('Ошибка при добавлении текста:', err);
//   } else {
//     console.log('Текст успешно добавлен!');
//   }
// });

// --------------------------

// const content = 'Привет, это текст для файла!';

// fs.writeFile('example.txt', content, 'utf8', (err) => {
//   if (err) {
//     console.error('Ошибка при записи файла:', err);
//   } else {
//     console.log('Файл успешно записан!');
//   }
// });
