import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function studentAttendanceSummary(studentId: string) {
  const total = await prisma.attendanceRecord.count({ where: { studentId }});
  const present = await prisma.attendanceRecord.count({ where: { studentId, status: "PRESENT" }});
  const absent = await prisma.attendanceRecord.count({ where: { studentId, status: "ABSENT" }});
  return { total, present, absent, percentPresent: total ? (present / total) * 100 : 0 };
}
