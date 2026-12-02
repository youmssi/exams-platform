-- AlterTable
ALTER TABLE "user" ADD COLUMN     "toursSeen" TEXT[] DEFAULT ARRAY[]::TEXT[];

