const FieldEntry = require("../models/FieldEntry");

class FieldBookController {
  static async create(req, res) {
    try {
      const data = req.body;
      const entry = await FieldEntry.create(data);
      res.json({ ok: true, entry });
    } catch (err) {
      console.error(err);
      res.status(500).json({ ok: false, error: "Error guardando registro" });
    }
  }

  static async list(req, res) {
    try {
      const { planchaId } = req.params;
      const entries = await FieldEntry.getByPlancha(planchaId);
      res.json(entries);
    } catch (err) {
      res.status(500).json({ error: "Error obteniendo registros" });
    }
  }

  static async evolution(req, res) {
    try {
      const { planchaId } = req.params;
      const evo = await FieldEntry.getEvolution(planchaId);
      res.json(evo);
    } catch (err) {
      res.status(500).json({ error: "Error obteniendo evolución" });
    }
  }
}

module.exports = FieldBookController;

