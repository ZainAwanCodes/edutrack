import express from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = express.Router();
const prisma = new PrismaClient();

router.post("/", authenticate, authorize(["ADMIN"]), async (req, res) => {
  const { name, teacherId } = req.body;
  const cls = await prisma.class.create({ data: { name, teacherId }});
  res.json(cls);
});

router.get("/", authenticate, async (req, res) => {
  const classes = await prisma.class.findMany({
    include: { teacher: true, enrollments: { include: { student: true } } }
  });
  res.json(classes);
});

router.post("/:id/enroll", authenticate, authorize(["ADMIN","TEACHER"]), async (req, res) => {
  const classId = req.params.id;
  const { studentId } = req.body;
  const enroll = await prisma.enrollment.create({ data: { classId, studentId }});
  res.json(enroll);
});

export default router;
