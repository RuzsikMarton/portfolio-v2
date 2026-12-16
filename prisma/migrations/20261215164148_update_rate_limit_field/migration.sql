/*
  Warnings:

  - You are about to drop the column `token` on the `rate_limit` table. All the data in the column will be lost.
  - Added the required column `tokens` to the `rate_limit` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "rate_limit" DROP COLUMN "token",
ADD COLUMN     "tokens" INTEGER NOT NULL;
