async function handleFoodzRoutes(req, res) {
  const urlParts = req.url.split('/');
  const id = urlParts[2] ? Number(urlParts[2]) : null;

  try {
    if (req.method === 'GET' && !id) {
      res.writeHead(200, {
        'Content-Type': 'application/json',
      });
      res.end(JSON.stringify([]));
    }
  } catch (error) {
    res.writeHead(500);
    res.end(JSON.stringify({ message: 'Server error' }));
  }
}

module.exports = {
  handleFoodzRoutes,
};
