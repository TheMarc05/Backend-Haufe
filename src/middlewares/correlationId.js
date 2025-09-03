import { randomUUID } from "crypto";

export function correlationId(req, res, next) {
  const id = randomUUID();

  req.correlationId = id;
  res.setHeader("x-correlation-id", id);

  next();
}
