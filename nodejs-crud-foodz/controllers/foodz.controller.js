// controller - это инструмент позволяющий извлекать
// и ложить данные в базу данных

const { readData, writeData } = require('../utils/file');

async function getAll(req, res) {
  const data = await readData();

  res.writeHead(200, {
    'Content-Type': 'application/json',
  });
  res.end(JSON.stringify(data));
}

async function getById(req, res, id) {
  const data = await readData();
  const item = data.find((el) => el.id === id);

  if (!item) {
    res.writeHead(404);
    return res.end(JSON.stringify({ message: 'Not found' }));
  }

  res.writeHead(200);
  res.end(JSON.stringify(item));
}

async function remove(req, res, id) {
  const data = await readData();
  const filtered = data.filter((el) => el.id !== id);

  if (data.length === filtered.length) {
    res.writeHead(404);
    return res.end(JSON.stringify({ message: 'Not found' }));
  }

  await writeData(filtered);

  res.writeHead(200);
  res.end(JSON.stringify({ message: 'Deleted success!' }));
}

module.exports = {
  getAll,
  getById,
  remove,
};
