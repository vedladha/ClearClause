const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "..", "db.json");

function readDB() {
    if (!fs.existsSync(DB_PATH)) return { contracts: {} };
    return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
}

function writeDB(db) {
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

function createContract(contract) {
    const db = readDB();
    db.contracts[contract.id] = contract;
    writeDB(db);
    return contract;
}

function updateContract(id, patch) {
    const db = readDB();
    if (!db.contracts[id]) return null;
    db.contracts[id] = { ...db.contracts[id], ...patch, updatedAt: new Date().toISOString() };
    writeDB(db);
    return db.contracts[id];
}

function getContract(id) {
    const db = readDB();
    return db.contracts[id] || null;
}

module.exports = { createContract, updateContract, getContract };
