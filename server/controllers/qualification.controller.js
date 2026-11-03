import Qualification from "../models/qualification.model.js";
import extend from "lodash/extend.js";
import errorHandler from "../helpers/dbErrorHandler.js";

// CREATE - add a new qualification (POST /api/qualifications)
const create = async (req, res) => {
  const qualification = new Qualification(req.body);
  try {
    await qualification.save();
    return res.status(200).json(qualification);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// LIST - get all qualifications (GET /api/qualifications)
const list = async (req, res) => {
  try {
    let qualifications = await Qualification.find();
    res.json(qualifications);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// FIND BY ID - runs automatically for any route with :qualificationId
const qualificationByID = async (req, res, next, id) => {
  try {
    let qualification = await Qualification.findById(id);
    if (!qualification)
      return res.status(400).json({
        error: "Qualification not found",
      });
    req.qualification = qualification;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve qualification",
    });
  }
};

// READ - get one qualification by id
const read = (req, res) => {
  return res.json(req.qualification);
};

// UPDATE - update one qualification by id
const update = async (req, res) => {
  try {
    let qualification = req.qualification;
    qualification = extend(qualification, req.body);
    await qualification.save();
    res.json(qualification);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// REMOVE - delete one qualification by id
const remove = async (req, res) => {
  try {
    let qualification = req.qualification;
    await qualification.deleteOne();
    res.json(qualification);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// REMOVE ALL - delete every qualification
const removeAll = async (req, res) => {
  try {
    let result = await Qualification.deleteMany({});
    res.json({
      message: result.deletedCount + " qualification(s) deleted",
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

export default { create, list, qualificationByID, read, update, remove, removeAll };