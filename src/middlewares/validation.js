import { errors, Joi, Segments } from "celebrate";
import { celebrate } from "celebrate";

export const validateCreateTask = celebrate({
  [Segments.BODY]: Joi.object({
    title: Joi.string().min(3).required(),
  }),
});

export const validateDeleteTask = celebrate({
  [Segments.PARAMS]: Joi.object({
    id: Joi.string().required().uuid(),
  }),
});

export const celebrateErrors = errors();
