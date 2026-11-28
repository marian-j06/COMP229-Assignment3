import express from "express";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// /api/users
// GET all and POST (sign up) are public
// DELETE all requires the user to be signed in
router
  .route("/api/users")
  .get(userCtrl.list)
  .post(userCtrl.create)
  .delete(authCtrl.requireSignin, userCtrl.isAdmin, userCtrl.removeAll);

// /api/users/:userId - PROTECTED ROUTES
// GET requires a valid token (signed in)
// PUT and DELETE require a valid token AND it must be your own account
router
  .route("/api/users/:userId")
  .get(authCtrl.requireSignin, userCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.remove);

// Whenever a URL has :userId, run userByID first to find that user
router.param("userId", userCtrl.userByID);

export default router;