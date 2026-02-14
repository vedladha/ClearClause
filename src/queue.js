const { runWorker } = require("./worker");

function enqueueAnalysis(job) {
    setTimeout(() => runWorker(job), 50);
}

module.exports = { enqueueAnalysis };
