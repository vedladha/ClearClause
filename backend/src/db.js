const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function createContract(contract) {
  return prisma.contract.create({
    data: {
      id: contract.id,
      filename: contract.filename,
      status: contract.status,
      s3Key: contract.s3Key ?? null,
      localPath: contract.localPath ?? null,
      result: contract.result ?? null,
      error: contract.error ?? null,
    },
  });
}

async function updateContract(id, patch) {
  try {
    return await prisma.contract.update({
      where: { id },
      data: {
        ...(patch.filename !== undefined ? { filename: patch.filename } : {}),
        ...(patch.status !== undefined ? { status: patch.status } : {}),
        ...(patch.s3Key !== undefined ? { s3Key: patch.s3Key } : {}),
        ...(patch.localPath !== undefined ? { localPath: patch.localPath } : {}),
        ...(patch.result !== undefined ? { result: patch.result } : {}),
        ...(patch.error !== undefined ? { error: patch.error } : {}),
      },
    });
  } catch (e) {
    
    return null;
  }
}

async function getContract(id) {
  return prisma.contract.findUnique({ where: { id } });
}

module.exports = { createContract, updateContract, getContract };