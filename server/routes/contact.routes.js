import express from "express";
import contactCtrl from "../controllers/contact.controller.js";

const router = express.Router();

// /api/contacts -> get all, add new, remove all
router
  .route("/api/contacts")
  .get(contactCtrl.list)
  .post(contactCtrl.create)
  .delete(contactCtrl.removeAll);

// /api/contacts/:contactId -> get by id, update by id, remove by id
router
  .route("/api/contacts/:contactId")
  .get(contactCtrl.read)
  .put(contactCtrl.update)
  .delete(contactCtrl.remove);

// Whenever a URL has :contactId, run contactByID first to find that contact
router.param("contactId", contactCtrl.contactByID);

export default router;