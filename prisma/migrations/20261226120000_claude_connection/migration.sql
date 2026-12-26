-- CreateTable
CREATE TABLE "OAuthClient" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "redirectUris" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "OAuthCode" (
    "codeHash" TEXT NOT NULL PRIMARY KEY,
    "clientId" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "redirectUri" TEXT NOT NULL,
    "codeChallenge" TEXT NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ClaudeConnection" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "userId" INTEGER NOT NULL,
    "clientId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "accessHash" TEXT NOT NULL,
    "accessExpiresAt" DATETIME NOT NULL,
    "refreshHash" TEXT NOT NULL,
    "refreshExpiresAt" DATETIME NOT NULL,
    "previousRefreshHash" TEXT,
    "refreshedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastUsedAt" DATETIME
);

-- CreateIndex
CREATE UNIQUE INDEX "ClaudeConnection_accessHash_key" ON "ClaudeConnection"("accessHash");

-- CreateIndex
CREATE UNIQUE INDEX "ClaudeConnection_refreshHash_key" ON "ClaudeConnection"("refreshHash");

-- CreateIndex
CREATE UNIQUE INDEX "ClaudeConnection_previousRefreshHash_key" ON "ClaudeConnection"("previousRefreshHash");

-- CreateIndex
CREATE INDEX "ClaudeConnection_userId_idx" ON "ClaudeConnection"("userId");

