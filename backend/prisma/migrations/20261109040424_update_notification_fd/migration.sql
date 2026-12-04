/*
  Warnings:

  - The primary key for the `Notification_FD` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Made the column `user_id` on table `Notification_FD` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Notification_FD" DROP CONSTRAINT "Notification_FD_pkey",
ALTER COLUMN "user_id" SET NOT NULL,
ADD CONSTRAINT "Notification_FD_pkey" PRIMARY KEY ("user_id", "created_at");
