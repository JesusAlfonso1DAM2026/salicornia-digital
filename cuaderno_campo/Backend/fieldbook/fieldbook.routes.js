const express = require("express");
const router = express.Router();
const controller = require("./fieldbook.controller");

router.get("/", controller.getFieldbook);
router.post("/", controller.postFieldbook);

module.exports = router;

