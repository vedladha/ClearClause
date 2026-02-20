require("dotenv").config();

const { SQSClient, ReceiveMessageCommand, DeleteMessageCommand } = require("@aws-sdk/client-sqs");
const { runWorker } = require("./worker");

function requireEnv(name) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env var: ${name}`);
  return v;
}

const region = requireEnv("AWS_REGION");
const QueueUrl = requireEnv("SQS_QUEUE_URL");

const sqs = new SQSClient({ region });

async function poll() {
  while (true) {
    try {
      const resp = await sqs.send(
        new ReceiveMessageCommand({
          QueueUrl,
          MaxNumberOfMessages: 1,
          WaitTimeSeconds: 20, // long polling
          VisibilityTimeout: 60, // seconds worker has to finish before retry
        })
      );

      const msgs = resp.Messages || [];
      if (msgs.length === 0) continue;

      const msg = msgs[0];
      const receiptHandle = msg.ReceiptHandle;

      let payload;
      try {
        payload = JSON.parse(msg.Body);
      } catch {
        payload = { contractId: msg.Body };
      }

      if (!payload.contractId) {
        console.error("[WORKER] Missing contractId in message:", msg.Body);
      } else {
        console.log("[WORKER] Processing", payload.contractId);
        await runWorker({ contractId: payload.contractId });
      }

      
      await sqs.send(
        new DeleteMessageCommand({
          QueueUrl,
          ReceiptHandle: receiptHandle,
        })
      );

      console.log("[WORKER] Done + deleted message");
    } catch (e) {
      console.error("[WORKER] poll error:", e);
      
      await new Promise((r) => setTimeout(r, 2000));
    }
  }
}

poll();