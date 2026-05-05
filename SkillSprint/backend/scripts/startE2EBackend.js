process.env.NODE_ENV = process.env.NODE_ENV || "development";
process.env.RUNNER_MODE = "local";
process.env.JUDGE_QUEUE_DRIVER = "memory";

await import("../src/server.js");
