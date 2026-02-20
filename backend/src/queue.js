const { SQSClient, SendMessageCommand } = require("@aws-sdk/client-sqs");

function requireEnv(name) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env var: ${name}`);
  return v;
}

const sqs = new SQSClient({ region: process.env.AWS_REGION });

async function enqueueAnalysis({ contractId }) {
  const QueueUrl = requireEnv("SQS_QUEUE_URL");

  const body = JSON.stringify({ contractId });

  await sqs.send(
    new SendMessageCommand({
      QueueUrl,
      MessageBody: body,
    })
  );
}

module.exports = { enqueueAnalysis };