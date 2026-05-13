class FieldEntry {
  constructor(data) {
    this.planchaId = data.planchaId;
    this.macetaId = data.macetaId || null;
    this.date = data.date;
    this.time = data.time;
    this.height = data.height;
    this.branches = data.branches;
    this.biomass = data.biomass;
    this.notes = data.notes || null;
    this.genetic = data.genetic || false;
    this.photoUrl = data.photoUrl || null;
    this.createdBy = "jesus"; // tu nombre en el proyecto
  }
}

module.exports = FieldEntry;
