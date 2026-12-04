-- CreateTable
CREATE TABLE "Notification_FD" (
    "email" VARCHAR(32) NOT NULL,
    "phone_number" VARCHAR(32) NOT NULL,
    "title" VARCHAR(255),
    "message" VARCHAR(255),
    "type" "NotificationTypeName",
    "user_id" INTEGER,
    "is_deleted" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL,
    "deleted_at" TIMESTAMP(6),

    CONSTRAINT "Notification_FD_pkey" PRIMARY KEY ("email","phone_number")
);
