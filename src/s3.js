const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const fs = require("fs");

function getS3Client() {
  const region = process.env.AWS_REGION;
  if (!region) throw new Error("Missing AWS_REGION in .env");
  return new S3Client({ region });
}

async function uploadFileToS3({ bucket, key, filePath, contentType }) {
  if (!bucket) throw new Error("Missing S3 bucket");
  if (!key) throw new Error("Missing S3 key");
  if (!filePath) throw new Error("Missing filePath");

  const s3 = getS3Client();
  const Body = fs.createReadStream(filePath);

  await s3.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body,
      ContentType: contentType || "application/pdf",
    })
  );

  return { bucket, key };
}

module.exports = { uploadFileToS3 };