-- Migration script to initialize Sagar Story OS Beta Database tables
CREATE TABLE IF NOT EXISTS characters (
    id VARCHAR(255) PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    apariencia TEXT,
    voz VARCHAR(255),
    personalidad TEXT,
    objetivos TEXT,
    miedos TEXT,
    relaciones TEXT,
    evolucion TEXT
);

CREATE TABLE IF NOT EXISTS universe_state (
    key VARCHAR(255) PRIMARY KEY,
    value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS video_cache (
    prompt_hash VARCHAR(64) PRIMARY KEY,
    video_url TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
