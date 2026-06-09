const Log = require("./logger");

async function main() {

  await Log(
    "backend",
    "error",
    "handler",
    "received string, expected bool"
  );

  await Log(
    "backend",
    "info",
    "service",
    "Server started successfully"
  );

  await Log(
    "backend",
    "fatal",
    "db",
    "Database connection failed"
  );

}

main();