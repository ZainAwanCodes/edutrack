import express from "express";
import http from "http";
import { Server as SocketIOServer } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import authRouter from "./controllers/auth.controller";
import classesRouter from "./controllers/classes.controller";
import attendanceRouter from "./controllers/attendance.controller";
import { initSocket } from "./utils/socket";

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, { cors: { origin: "*" } });

initSocket(io);

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/classes", classesRouter);
app.use("/api/attendance", attendanceRouter);

// Export XMLs
app.get("/api/export/:file", (req, res) => {
  const file = req.params.file;
  const filePath = path.join(__dirname, "../data", `${file}.xml`);
  if (fs.existsSync(filePath)) res.sendFile(filePath);
  else res.status(404).json({ message: "File not found" });
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
