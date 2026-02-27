const {
  getAll,
  getById,
  remove,
  create,
  update,
} = require('../controllers/foodz.controller');

async function handleFoodzRoutes(req, res) {
  const urlParts = req.url.split('/');
  const id = urlParts[2] ? Number(urlParts[2]) : null;

  try {
    if (req.method === 'GET' && !id) {
      return getAll(req, res);
    }

    if (req.method === 'GET' && id) {
      return getById(req, res, id);
    }

    if (req.method === 'DELETE' && id) {
      return remove(req, res, id);
    }

    // cоздание
    if (req.method === 'POST') {
      return create(req, res);
    }

    // обновление
    if (req.method === 'PATCH' && id) {
      return update(req, res, id, true);
    }

    if (req.method === 'PUT' && id) {
      return update(req, res, id, false);
    }
  } catch (error) {
    res.writeHead(500);
    res.end(JSON.stringify({ message: 'Server error' }));
  }
}

module.exports = {
  handleFoodzRoutes,
};
