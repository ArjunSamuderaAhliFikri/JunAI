CREATE TABLE "google_meet_sessions" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "space_name" TEXT NOT NULL,
    "meeting_uri" VARCHAR(512) NOT NULL,
    "meeting_code" VARCHAR(128),
    "title" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "google_meet_sessions_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "google_meet_sessions_space_name_key" ON "google_meet_sessions"("space_name");
CREATE INDEX "google_meet_sessions_user_id_created_at_idx" ON "google_meet_sessions"("user_id", "created_at");

ALTER TABLE "google_meet_sessions"
ADD CONSTRAINT "google_meet_sessions_user_id_fkey"
FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
