ALTER TABLE project_asset_records ADD COLUMN duration TEXT;
ALTER TABLE project_asset_records ADD COLUMN format TEXT;
ALTER TABLE project_asset_records ADD COLUMN clip_count INTEGER DEFAULT 0;
ALTER TABLE project_asset_records ADD COLUMN export_profile TEXT;
