import { Router } from "express";

export default function gameRoutes(controller) {
  const router = Router();

  router.get   ("/categories",  (req, res) => controller.categories(req, res));
  router.post  ("/games",       (req, res) => controller.create(req, res));
  router.get   ("/games",       (req, res) => controller.getAll(req, res));
  router.get   ("/games/:id",   (req, res) => controller.getById(req, res));
  router.put   ("/games/:id",   (req, res) => controller.update(req, res));
  router.delete("/games/:id",   (req, res) => controller.delete(req, res));

  return router;
}
