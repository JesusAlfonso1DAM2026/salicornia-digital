-- Tabla de planchas (simplificada, para FK)
CREATE TABLE planchas (
  id           VARCHAR(16) PRIMARY KEY,
  section_id   VARCHAR(16) NOT NULL,
  area_m2      NUMERIC(6,2),
  status       VARCHAR(32),
  macetas      INTEGER
);

-- Tabla de registros de cuaderno de campo
CREATE TABLE fieldbook_entries (
  id           SERIAL PRIMARY KEY,
  code         VARCHAR(32) UNIQUE NOT NULL, -- CB-001, CB-002...
  plancha_id   VARCHAR(16) NOT NULL REFERENCES planchas(id) ON DELETE CASCADE,
  maceta_id    VARCHAR(16),                 -- 'M-001' o NULL (plancha completa)
  date         DATE NOT NULL,
  time         TIME NOT NULL,
  height_cm    NUMERIC(6,2) NOT NULL,
  branches     INTEGER NOT NULL,
  biomass_g    NUMERIC(8,2) NOT NULL,
  notes        TEXT,
  genetic      BOOLEAN NOT NULL DEFAULT FALSE,
  photo_url    TEXT,                        -- URL en S3 / storage, no base64
  created_at   TIMESTAMP NOT NULL DEFAULT NOW(),
  created_by   VARCHAR(64)                  -- username del usuario
);

CREATE INDEX idx_fieldbook_plancha_date
  ON fieldbook_entries (plancha_id, date);
