const { getCSVCoordinates } = require("../../models/overlay.model");

async function httpAddFileOverlay(req, res) {
  return res.status(200).json(await getCSVCoordinates());
}

module.exports = { httpAddFileOverlay };
