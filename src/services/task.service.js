import { TaskRepository } from "../repositories/task.repository.js";

const canTransition = (current, next) => {
  if (current === "OPEN" && next === "IN_PROGRESS") return true;
  if (current === "IN_PROGRESS" && next === "DONE") return true;
  return false;
};

export const TaskService = {
  async create({ title }) {
    return await TaskRepository.create({ title });
  },
  async update({ id, ...updates }) {
    const task = await TaskRepository.findById(id);
    if (!task) throw new Error("Task not found");

    const updateData = {};

    if (updates.title) {
      updateData.title = updates.title;
    }

    if (updates.status) {
      const newStatus = updates.status;

      if (task.status !== newStatus && !canTransition(task.status, newStatus)) {
        throw new Error("Invalid status transition");
      }

      updateData.status = newStatus;
    }

    await TaskRepository.update({ id, ...updateData });
    return await TaskRepository.findById(id);
  },
  async delete(id) {
    const task = await TaskRepository.findById(id);
    if (!task) throw new Error("Task not found");
    if (task.id === id) {
      await TaskRepository.delete(id);
      return await TaskRepository.findById(id);
    }
  },
};
