import express from "express";
import qualificationCtrl from "../controllers/qualification.controller.js";

const router = express.Router();

// /api/qualifications -> get all, add new, remove all
router
  .route("/api/qualifications")
  .get(qualificationCtrl.list)
  .post(qualificationCtrl.create)
  .delete(qualificationCtrl.removeAll);

// /api/qualifications/:qualificationId -> get by id, update by id, remove by id
router
  .route("/api/qualifications/:qualificationId")
  .get(qualificationCtrl.read)
  .put(qualificationCtrl.update)
  .delete(qualificationCtrl.remove);

// Whenever a URL has :qualificationId, run qualificationByID first
router.param("qualificationId", qualificationCtrl.qualificationByID);

export default router;