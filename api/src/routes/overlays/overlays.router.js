const express = require("express");

const { httpAddFileOverlay } = require("./overlays.controller");

const overlayRouter = express.Router();

overlayRouter.get("/", httpAddFileOverlay);

module.exports = overlayRouter;
