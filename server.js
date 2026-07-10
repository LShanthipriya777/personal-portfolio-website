const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const Project = require("./Project");

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname)));

mongoose.connect(
  "mongodb://127.0.0.1:27017/portfolio"
);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/api/projects", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

app.post("/api/projects", async (req, res) => {
  const project = new Project(req.body);
  await project.save();
  res.json(project);
});

const port = Number(process.env.PORT) || 3000;

const startServer = (listenPort) => {
  const server = app.listen(listenPort, () => {
    console.log(`Server running on port ${listenPort}`);
  });


  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      const nextPort = listenPort + 1;
      console.warn(`Port ${listenPort} is busy, trying ${nextPort}...`);
      server.close(() => startServer(nextPort));
    } else {
      console.error(error);
      process.exit(1);
    }
  });
};

startServer(port);