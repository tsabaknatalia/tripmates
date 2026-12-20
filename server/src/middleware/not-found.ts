import { NotFoundError } from "../errors/app-error.js";

export function notFound() {
  throw new NotFoundError("Маршрут API не знайдено");
}
