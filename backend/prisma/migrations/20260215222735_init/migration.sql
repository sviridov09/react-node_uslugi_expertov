-- CreateTable
CREATE TABLE "cards" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "city" TEXT,
    "info" TEXT,
    "price" REAL,
    "img" JSONB,
    "sqrt" INTEGER,
    "date" TEXT,
    "creator" TEXT,
    "address" TEXT,
    "title" TEXT,
    "typeHouse" TEXT,
    "korp" TEXT,
    "hight" TEXT,
    "parking" TEXT,
    "type" TEXT,
    "repair" TEXT,
    "amenities" JSONB,
    "termsPurchase" JSONB,
    "masterPlan" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX "cards_name_key" ON "cards"("name");
