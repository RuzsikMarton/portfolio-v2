-- CreateTable
CREATE TABLE "rate_limit" (
    "key" TEXT NOT NULL,
    "token" INTEGER NOT NULL,
    "lastRefillAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "rate_limit_pkey" PRIMARY KEY ("key")
);
