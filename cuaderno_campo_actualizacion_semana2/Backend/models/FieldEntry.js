// MODELO OFICIAL DEL CUADERNO

const db = require("../config/db");

class FieldEntry {
  static async create(data) {
    const {
      plancha_id,
      maceta_id,
      fecha,
      hora,
      altura_cm,
      n_ramificaciones,
      biomasa_g,
      observaciones,
      foto_base64
    } = data;

    const result = await db.query(
      `INSERT INTO registros_campo
      (plancha_id, maceta_id, fecha, hora, altura_cm, n_ramificaciones, biomasa_g, observaciones, foto_base64)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING id, fecha`,
      [
        plancha_id,
        maceta_id,
        fecha,
        hora,
        altura_cm,
        n_ramificaciones,
        biomasa_g,
        observaciones,
        foto_base64
      ]
    );

    return result.rows[0];
  }

  static async getByPlancha(planchaId) {
    const result = await db.query(
      `SELECT * FROM registros_campo
       WHERE plancha_id = $1
       ORDER BY fecha DESC, hora DESC`,
      [planchaId]
    );
    return result.rows;
  }

  static async getEvolution(planchaId) {
    const result = await db.query(
      `SELECT fecha, altura_cm, biomasa_g
       FROM registros_campo
       WHERE plancha_id = $1
       ORDER BY fecha ASC`,
      [planchaId]
    );
    return result.rows;
  }
}

module.exports = FieldEntry;
