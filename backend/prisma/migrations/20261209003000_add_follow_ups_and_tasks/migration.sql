CREATE TYPE "FollowUpPriorityName" AS ENUM ('HIGH', 'MEDIUM', 'LOW');
CREATE TYPE "FollowUpStatusName" AS ENUM ('TODO', 'IN_PROGRESS', 'DONE');

CREATE TABLE "follow_ups" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "meeting_title" VARCHAR(255),
    "description" TEXT,
    "priority" "FollowUpPriorityName" NOT NULL DEFAULT 'MEDIUM',
    "status" "FollowUpStatusName" NOT NULL DEFAULT 'TODO',
    "due_date" TIMESTAMP(3),
    "assignee_id" TEXT,
    "created_by_id" TEXT NOT NULL,
    "is_deleted" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "follow_ups_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "tasks" (
    "id" TEXT NOT NULL,
    "follow_up_id" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "is_completed" BOOLEAN NOT NULL DEFAULT false,
    "is_deleted" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tasks_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "follow_ups_status_is_deleted_idx" ON "follow_ups"("status", "is_deleted");
CREATE INDEX "follow_ups_assignee_id_idx" ON "follow_ups"("assignee_id");
CREATE INDEX "tasks_follow_up_id_is_deleted_idx" ON "tasks"("follow_up_id", "is_deleted");

ALTER TABLE "follow_ups" ADD CONSTRAINT "follow_ups_assignee_id_fkey"
    FOREIGN KEY ("assignee_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "follow_ups" ADD CONSTRAINT "follow_ups_created_by_id_fkey"
    FOREIGN KEY ("created_by_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_follow_up_id_fkey"
    FOREIGN KEY ("follow_up_id") REFERENCES "follow_ups"("id") ON DELETE CASCADE ON UPDATE CASCADE;
