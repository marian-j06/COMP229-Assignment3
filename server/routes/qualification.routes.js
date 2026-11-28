import express from "express";
import qualificationCtrl from "../controllers/qualification.controller.js";
import authCtrl from "../controllers/auth.controller.js";
import userCtrl from "../controllers/user.controller.js";

const router = express.Router();

// /api/qualifications -> get all, add new, remove all
router
  .route("/api/qualifications")
  .get(qualificationCtrl.list)
  .post(authCtrl.requireSignin, userCtrl.isAdmin, qualificationCtrl.create)
  .delete(authCtrl.requireSignin, userCtrl.isAdmin, qualificationCtrl.removeAll);

// /api/qualifications/:qualificationId -> get by id, update by id, remove by id
router
  .route("/api/qualifications/:qualificationId")
  .get(qualificationCtrl.read)
  .put(authCtrl.requireSignin, userCtrl.isAdmin, qualificationCtrl.update)
  .delete(authCtrl.requireSignin, userCtrl.isAdmin, qualificationCtrl.remove);

// Whenever a URL has :qualificationId, run qualificationByID first
router.param("qualificationId", qualificationCtrl.qualificationByID);

export default router;