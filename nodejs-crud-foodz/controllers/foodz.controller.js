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

async function update(req, res, id, isPatch = false) {
  const body = await getRequestBody(req);
  const data = await readData();

  const index = data.findIndex((el) => el.id === id);

  if (index === -1) {
    res.writeHead(404);
    return res.end(JSON.stringify({ message: 'Not found' }));
  }

  if (isPatch) {
    data[index] = { ...data[index], ...body };
  } else {
    data[index] = { id, ...body };
  }

  await writeData(data);

  res.writeHead(200);
  res.end(JSON.stringify(data[index]));
}

async function create(req, res) {
  const body = await getRequestBody(req);
  const data = await readData();

  const newItem = {
    id: Date.now(),
    ...body,
  };

  data.push(newItem);
  await writeData(data);

  res.writeHead(201);
  res.end(JSON.stringify(newItem));
}

//функция помощник для извлечения body (тело запроса - то что отправляют) из request (запроса)
function getRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', () => {
      resolve(JSON.parse(body));
    });

    req.on('error', (err) => reject(err));
  });
}

module.exports = {
  getAll,
  getById,
  remove,
  create,
  update,
};
