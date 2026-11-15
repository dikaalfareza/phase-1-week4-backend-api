require("dotenv").config();
const app = require("./app");
const mongoose = require("mongoose");

let server;
let port = 3000;

async function startServer() {
  try {
    await mongoose.connect(process.env.DATABASE_URL);

    console.log("Connected to Database");

    server = app.listen(port, () => {
      console.log(`Listening to port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    
    try {
      await mongoose.disconnect();
    } catch (disconnectError) {
      console.error("Failed to disconnect MongoDB:", disconnectError);
    }
    
    process.exitCode = 1;
  }
}

const exitHandler = async (exitCode = 1) => {
  try {
    if (server) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });

      console.log("Server closed");
      server = undefined;
    }
    
    await mongoose.disconnect();
    console.log('Mongoose disconnected');
  } catch (error) {
    console.error("Shutdown error:", error);
    process.exitCode = 1;
    return;
  }

  process.exitCode = exitCode;
};

const unexpectedErrorHandler = async (error) => {
  console.error(error);
  await exitHandler(1);
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);

process.once("SIGTERM", () => {
  void exitHandler(0);
});

process.once("SIGINT", () => {
  void exitHandler(0);
});

startServer();