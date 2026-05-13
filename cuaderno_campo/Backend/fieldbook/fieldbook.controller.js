const FieldEntry = require("./FieldEntry");
const repo = require("./fieldbook.repository");

async function getFieldbook(req, res) {
  const { planchaId } = req.query;

  if (!planchaId) {
    return res.status(400).json({ error: "planchaId requerido" });
  }

  const entries = await repo.listByPlancha(planchaId);
  res.json(entries);
}

async function postFieldbook(req, res) {
  const entry = new FieldEntry(req.body);
  const saved = await repo.createEntry(entry);
  res.status(201).json(saved);
}

module.exports = { getFieldbook, postFieldbook };
