CREATE TABLE "google_meet_credentials" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "encrypted_tokens" TEXT,
    "oauth_state_hash" TEXT,
    "oauth_state_expires_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "google_meet_credentials_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "google_meet_credentials_user_id_key" ON "google_meet_credentials"("user_id");
CREATE UNIQUE INDEX "google_meet_credentials_oauth_state_hash_key" ON "google_meet_credentials"("oauth_state_hash");

ALTER TABLE "google_meet_credentials"
ADD CONSTRAINT "google_meet_credentials_user_id_fkey"
FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
