-- DepositBench 限时只读脱敏订金排期简报数据表（含检索与过期清理索引）
CREATE TABLE IF NOT EXISTS deposit_shares (
  id TEXT PRIMARY KEY,
  owner_hash TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  team_label TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  revoked_at INTEGER
);
CREATE INDEX IF NOT EXISTS idx_deposit_shares_owner_created ON deposit_shares (owner_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_deposit_shares_expires ON deposit_shares (expires_at);
