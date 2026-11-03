CREATE TABLE IF NOT EXISTS cms_auth_flows (
 token_hash TEXT PRIMARY KEY,
 kind TEXT NOT NULL CHECK(kind IN ('login','registration','password_grant')),
 actor_session TEXT,
 encrypted_payload TEXT NOT NULL,
 expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cms_auth_flows_expiry ON cms_auth_flows(expires_at);
