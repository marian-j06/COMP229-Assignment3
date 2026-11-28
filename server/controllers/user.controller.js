import User from "../models/user.model.js";
import extend from "lodash/extend.js";
import errorHandler from "../helpers/dbErrorHandler.js";
const create = async (req, res) => {
  delete req.body.role;
  const user = new User(req.body);
  try {
    await user.save();
    return res.status(200).json({
      message: "Successfully signed up!",
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};
const list = async (req, res) => {
  try {
    let users = await User.find().select("name email role updated created");
    res.json(users);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};
const userByID = async (req, res, next, id) => {
  try {
    let user = await User.findById(id);
    if (!user)
      return res.status(400).json({
        error: "User not found",
      });
    req.profile = user;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve user",
    });
  }
};
const read = (req, res) => {
  req.profile.hashed_password = undefined;
  req.profile.salt = undefined;
  return res.json(req.profile);
};
const update = async (req, res) => {
  try {
    delete req.body.role;
    let user = req.profile;
    user = extend(user, req.body);
    user.updated = Date.now();
    await user.save();
    user.hashed_password = undefined;
    user.salt = undefined;
    res.json(user);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};
const remove = async (req, res) => {
  try {
    let user = req.profile;
    let deletedUser = await user.deleteOne();
    deletedUser.hashed_password = undefined;
    deletedUser.salt = undefined;
    res.json(deletedUser);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// REMOVE ALL - delete every user (DELETE /api/users)
const removeAll = async (req, res) => {
  try {
    let result = await User.deleteMany({});
    res.json({
      message: result.deletedCount + " user(s) deleted",
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// Only lets the Admin through. Always put it AFTER authCtrl.requireSignin in the routes.
// Differs from the slide: the slide checks req.profile.admin, but our field is "role",
// and req.profile only exists on /api/users/:userId routes. So we find the signed-in
// user from the token (req.auth._id) and check their role instead.
const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.auth._id);
    const isAdmin = user && user.role === "Admin";
    if (!isAdmin) {
      return res.status(403).json({
        error: "User is not an Admin",
      });
    }
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not check user role",
    });
  }
};
export default { create, userByID, read, list, remove, update, removeAll, isAdmin };

