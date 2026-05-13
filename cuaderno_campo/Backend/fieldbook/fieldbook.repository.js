const db = require("../db");

async function listByPlancha(planchaId) {
  const result = await db.query(
    `SELECT * FROM fieldbook_entries
     WHERE plancha_id = $1
     ORDER BY date DESC, time DESC`,
    [planchaId]
  );

  return result.rows;
}

async function createEntry(entry) {
  const result = await db.query(
    `INSERT INTO fieldbook_entries
       (code, plancha_id, maceta_id, date, time,
        height_cm, branches, biomass_g, notes,
        genetic, photo_url, created_by)
     VALUES (
       'CB-' || LPAD((SELECT COALESCE(MAX(id),0)+1 FROM fieldbook_entries)::text, 3, '0'),
       $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11
     )
     RETURNING *`,
    [
      entry.planchaId,
      entry.macetaId,
      entry.date,
      entry.time,
      entry.height,
      entry.branches,
      entry.biomass,
      entry.notes,
      entry.genetic,
      entry.photoUrl,
      entry.createdBy
    ]
  );

  return result.rows[0];
}

module.exports = { listByPlancha, createEntry };
