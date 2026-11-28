import express from "express";
import contactCtrl from "../controllers/contact.controller.js";
import authCtrl from "../controllers/auth.controller.js";
import userCtrl from "../controllers/user.controller.js";

const router = express.Router();

// /api/contacts -> get all, add new, remove all
router
  .route("/api/contacts")
  .get(authCtrl.requireSignin, userCtrl.isAdmin, contactCtrl.list)
  .post(contactCtrl.create)
  .delete(authCtrl.requireSignin, userCtrl.isAdmin, contactCtrl.removeAll);

// /api/contacts/:contactId -> get by id, update by id, remove by id
router
  .route("/api/contacts/:contactId")
  .get(authCtrl.requireSignin, userCtrl.isAdmin, contactCtrl.read)
  .put(authCtrl.requireSignin, userCtrl.isAdmin, contactCtrl.update)
  .delete(authCtrl.requireSignin, userCtrl.isAdmin, contactCtrl.remove);

// Whenever a URL has :contactId, run contactByID first to find that contact
router.param("contactId", contactCtrl.contactByID);

export default router;