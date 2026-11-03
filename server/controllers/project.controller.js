import Project from "../models/project.model.js";
import extend from "lodash/extend.js";
import errorHandler from "../helpers/dbErrorHandler.js";

// CREATE - add a new project (POST /api/projects)
const create = async (req, res) => {
  const project = new Project(req.body);
  try {
    await project.save();
    return res.status(200).json(project);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// LIST - get all projects (GET /api/projects)
const list = async (req, res) => {
  try {
    let projects = await Project.find();
    res.json(projects);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// FIND BY ID - runs automatically for any route with :projectId
// It finds the project and stores it in req.project for read/update/remove
const projectByID = async (req, res, next, id) => {
  try {
    let project = await Project.findById(id);
    if (!project)
      return res.status(400).json({
        error: "Project not found",
      });
    req.project = project;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve project",
    });
  }
};

// READ - get one project by id (GET /api/projects/:projectId)
const read = (req, res) => {
  return res.json(req.project);
};

// UPDATE - update one project by id (PUT /api/projects/:projectId)
const update = async (req, res) => {
  try {
    let project = req.project;
    project = extend(project, req.body);
    await project.save();
    res.json(project);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// REMOVE - delete one project by id (DELETE /api/projects/:projectId)
const remove = async (req, res) => {
  try {
    let project = req.project;
    await project.deleteOne();
    res.json(project);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// REMOVE ALL - delete every project (DELETE /api/projects)
const removeAll = async (req, res) => {
  try {
    let result = await Project.deleteMany({});
    res.json({
      message: result.deletedCount + " project(s) deleted",
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

export default { create, list, projectByID, read, update, remove, removeAll };