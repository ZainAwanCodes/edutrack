import { Server } from "socket.io";

let io: Server | null = null;

export function initSocket(server: Server) {
  io = server;
  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    socket.on("joinClass", (classId: string) => {
      socket.join(`class_${classId}`);
    });

    socket.on("leaveClass", (classId: string) => {
      socket.leave(`class_${classId}`);
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });
  });
}

export function emitAttendanceUpdate(classId: string, payload: any) {
  if (!io) return;
  io.to(`class_${classId}`).emit("attendance:update", payload);
}
