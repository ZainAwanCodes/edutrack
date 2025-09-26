import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcrypt";
const prisma = new PrismaClient();

async function main() {
  const hashedAdmin = await bcrypt.hash("admin123", 10);
  await prisma.user.create({
    data: { username: "admin", email: "admin@example.com", password: hashedAdmin, role: Role.ADMIN }
  });

  const hashedTeacher = await bcrypt.hash("teacher123", 10);
  const teacher = await prisma.user.create({
    data: { username: "teacher1", email: "teacher1@example.com", password: hashedTeacher, role: Role.TEACHER }
  });

  const hashedStudent = await bcrypt.hash("student123", 10);
  const student = await prisma.user.create({
    data: { username: "student1", email: "student1@example.com", password: hashedStudent, role: Role.STUDENT }
  });

  const cls = await prisma.class.create({ data: { name: "CS-101", teacherId: teacher.id }});
  await prisma.enrollment.create({ data: { classId: cls.id, studentId: student.id }});
}

main().then(() => process.exit(0));
