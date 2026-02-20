const express = require("express");
const multer = require("multer");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const { createContract, getContract } = require("./db");
const { enqueueAnalysis } = require("./queue");
const { uploadFileToS3 } = require("./s3");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "..", "uploads")),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

// POST /api/contracts
router.post("/contracts", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "Missing file field 'file'" });

    const id = uuidv4();

    // Upload PDF to S3
    const s3Key = `contracts/${id}/original.pdf`;
    await uploadFileToS3({
      bucket: process.env.S3_BUCKET,
      key: s3Key,
      filePath: req.file.path,
      contentType: req.file.mimetype
    });

    const contract = {
      id,
      filename: req.file.originalname,
      localPath: req.file.path, 
      s3Key,                    
      status: "UPLOADED",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    createContract(contract);
    await enqueueAnalysis({ contractId: id });

    res.json({ contractId: id, status: contract.status });
  } catch (e) {
    console.error("Upload failed:", e);
    res.status(500).json({ error: "Upload failed", details: String(e) });
  }
});

router.get("/contracts/:id/status", async (req, res) => {
  const c = await getContract(req.params.id);
  if (!c) return res.status(404).json({ error: "Not found" });

  return res.json({
    status: c.status,
    error: c.error ?? null
  });
});


router.get("/contracts/:id/result", async (req, res) => {
  const c = await getContract(req.params.id);
  if (!c) return res.status(404).json({ error: "Not found" });

  if (c.status !== "DONE") {
    return res.status(409).json({ error: "Not ready", status: c.status });
  }

  return res.json(c.result);
});

module.exports = router;
