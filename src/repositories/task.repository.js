import { prisma } from "../db/prisma.js";

export const TaskRepository = {
  async create(data) {
    return await prisma.task.create({ data });
  },
  async findById(id) {
    return await prisma.task.findUnique({ where: { id } });
  },
  async update(data) {
    return await prisma.task.update({ where: { id: data.id }, data });
  },
  async delete(id) {
    return await prisma.task.delete({ where: { id } });
  },
};
