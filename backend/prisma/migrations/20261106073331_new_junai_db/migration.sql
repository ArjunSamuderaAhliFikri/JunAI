/*
  Warnings:

  - The primary key for the `chat_reminder_history_details` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `chat_sub_reminder_histories` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `document_histories` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `meetwise_documents` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `notifications` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `reminders` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `roles` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `users` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE "chat_reminder_history_details" DROP CONSTRAINT "chat_reminder_history_details_parent_chat_id_fkey";

-- DropForeignKey
ALTER TABLE "chat_reminder_history_details" DROP CONSTRAINT "chat_reminder_history_details_user_id_fkey";

-- DropForeignKey
ALTER TABLE "chat_sub_reminder_histories" DROP CONSTRAINT "chat_sub_reminder_histories_user_id_fkey";

-- DropForeignKey
ALTER TABLE "document_histories" DROP CONSTRAINT "document_histories_document_id_fkey";

-- DropForeignKey
ALTER TABLE "meetwise_documents" DROP CONSTRAINT "meetwise_documents_author_id_fkey";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "notifications_user_id_fkey";

-- DropForeignKey
ALTER TABLE "reminders" DROP CONSTRAINT "reminders_user_id_fkey";

-- DropForeignKey
ALTER TABLE "users" DROP CONSTRAINT "users_role_id_fkey";

-- AlterTable
ALTER TABLE "chat_reminder_history_details" DROP CONSTRAINT "chat_reminder_history_details_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "parent_chat_id" SET DATA TYPE TEXT,
ALTER COLUMN "user_id" SET DATA TYPE TEXT,
ADD CONSTRAINT "chat_reminder_history_details_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "chat_reminder_history_details_id_seq";

-- AlterTable
ALTER TABLE "chat_sub_reminder_histories" DROP CONSTRAINT "chat_sub_reminder_histories_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "user_id" SET DATA TYPE TEXT,
ADD CONSTRAINT "chat_sub_reminder_histories_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "chat_sub_reminder_histories_id_seq";

-- AlterTable
ALTER TABLE "document_histories" DROP CONSTRAINT "document_histories_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "document_id" SET DATA TYPE TEXT,
ADD CONSTRAINT "document_histories_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "document_histories_id_seq";

-- AlterTable
ALTER TABLE "meetwise_documents" DROP CONSTRAINT "meetwise_documents_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "author_id" SET DATA TYPE TEXT,
ADD CONSTRAINT "meetwise_documents_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "meetwise_documents_id_seq";

-- AlterTable
ALTER TABLE "notifications" DROP CONSTRAINT "notifications_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "user_id" SET DATA TYPE TEXT,
ADD CONSTRAINT "notifications_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "notifications_id_seq";

-- AlterTable
ALTER TABLE "reminders" DROP CONSTRAINT "reminders_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "user_id" SET DATA TYPE TEXT,
ADD CONSTRAINT "reminders_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "reminders_id_seq";

-- AlterTable
ALTER TABLE "roles" DROP CONSTRAINT "roles_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "roles_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "roles_id_seq";

-- AlterTable
ALTER TABLE "users" DROP CONSTRAINT "users_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "role_id" SET DATA TYPE TEXT,
ADD CONSTRAINT "users_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "users_id_seq";

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "meetwise_documents" ADD CONSTRAINT "meetwise_documents_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "document_histories" ADD CONSTRAINT "document_histories_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "meetwise_documents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reminders" ADD CONSTRAINT "reminders_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_sub_reminder_histories" ADD CONSTRAINT "chat_sub_reminder_histories_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_reminder_history_details" ADD CONSTRAINT "chat_reminder_history_details_parent_chat_id_fkey" FOREIGN KEY ("parent_chat_id") REFERENCES "chat_sub_reminder_histories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_reminder_history_details" ADD CONSTRAINT "chat_reminder_history_details_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
