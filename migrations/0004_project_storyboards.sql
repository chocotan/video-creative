CREATE TABLE IF NOT EXISTS project_storyboards (
  project_id TEXT PRIMARY KEY,
  scenes_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
