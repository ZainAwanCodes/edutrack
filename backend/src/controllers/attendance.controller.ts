import express from "express";
import { PrismaClient, AttendanceStatus } from "@prisma/client";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { emitAttendanceUpdate } from "../utils/socket";
import fs from "fs";
import path from "path";

const router = express.Router();
const prisma = new PrismaClient();

function appendAttendanceToXML(record: any) {
  const filePath = path.join(__dirname, "../../data/attendance.xml");
  try {
    const xml = fs.readFileSync(filePath, "utf8");
    const insert = `
  <Record>
    <Id>${record.id}</Id>
    <StudentId>${record.studentId}</StudentId>
    <ClassId>${record.classId}</ClassId>
    <Date>${record.date.toISOString().split("T")[0]}</Date>
    <Status>${record.status}</Status>
    <RecordedById>${record.recordedById}</RecordedById>
  </Record>`;
    const newXml = xml.replace("</AttendanceRecords>", `${insert}\n</AttendanceRecords>`);
    fs.writeFileSync(filePath, newXml, "utf8");
  } catch (err) {
    console.error("XML update failed:", err);
  }
}

router.post("/mark", authenticate, authorize(["TEACHER"]), async (req, res) => {
  const { studentId, classId, date, status } = req.body;
  const rec = await prisma.attendanceRecord.create({
    data: {
      studentId,
      classId,
      date: new Date(date),
      status: status as AttendanceStatus,
      recordedById: req.user!.id
    }
  });

  emitAttendanceUpdate(classId, { action: "created", record: rec });
  appendAttendanceToXML(rec);

  res.json(rec);
});

export default router;
