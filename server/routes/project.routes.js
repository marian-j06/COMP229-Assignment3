import express from "express";
import projectCtrl from "../controllers/project.controller.js";

const router = express.Router();

// /api/projects -> get all, add new, remove all
router
  .route("/api/projects")
  .get(projectCtrl.list)
  .post(projectCtrl.create)
  .delete(projectCtrl.removeAll);

// /api/projects/:projectId -> get by id, update by id, remove by id
router
  .route("/api/projects/:projectId")
  .get(projectCtrl.read)
  .put(projectCtrl.update)
  .delete(projectCtrl.remove);

// Whenever a URL has :projectId, run projectByID first to find that project
router.param("projectId", projectCtrl.projectByID);

export default router;