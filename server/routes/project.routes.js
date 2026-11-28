import express from "express";
import projectCtrl from "../controllers/project.controller.js";
import authCtrl from "../controllers/auth.controller.js";
import userCtrl from "../controllers/user.controller.js";

const router = express.Router();

// /api/projects -> get all, add new, remove all
router
  .route("/api/projects")
  .get(projectCtrl.list)
  .post(authCtrl.requireSignin, userCtrl.isAdmin, projectCtrl.create)
  .delete(authCtrl.requireSignin, userCtrl.isAdmin, projectCtrl.removeAll);

// /api/projects/:projectId -> get by id, update by id, remove by id
router
  .route("/api/projects/:projectId")
  .get(projectCtrl.read)
  .put(authCtrl.requireSignin, userCtrl.isAdmin, projectCtrl.update)
  .delete(authCtrl.requireSignin, userCtrl.isAdmin, projectCtrl.remove);

// Whenever a URL has :projectId, run projectByID first to find that project
router.param("projectId", projectCtrl.projectByID);

export default router;