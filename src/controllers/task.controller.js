import { TaskService } from "../services/task.service.js";

export const TaskController = {
  create: async (req, res, next) => {
    try {
      const { title } = req.body;
      const created = await TaskService.create({ title });
      res.status(201).json(created);
    } catch (error) {
      next(error);
    }
  },
  update: async (req, res, next) => {
    try {
      const { id } = req.params;
      const updates = req.body;

      if (updates.status) {
        const validStatus = ["OPEN", "IN_PROGRESS", "DONE"];
        if (!validStatus.includes(updates.status)) {
          return res.status(400).json({ message: "Invalid status" });
        }
      }

      const updated = await TaskService.update({ id, ...updates });
      res.status(200).json(updated);
    } catch (error) {
      next(error);
    }
  },
  delete: async (req, res, next) => {
    try {
      const { id } = req.params;
      await TaskService.delete(id);
      res.status(204).json({ message: "Task deleted successfully" });
    } catch (error) {
      next(error);
    }
  },
};
