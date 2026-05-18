const express = require("express");
const router = express.Router();
const FieldBookController = require("../controllers/FieldBookController");

router.post("/", FieldBookController.create);
router.get("/:planchaId", FieldBookController.list);
router.get("/:planchaId/evolution", FieldBookController.evolution);

module.exports = router;


