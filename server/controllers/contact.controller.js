import Contact from "../models/contact.model.js";
import extend from "lodash/extend.js";
import errorHandler from "../helpers/dbErrorHandler.js";

// CREATE - add a new contact (POST /api/contacts)
const create = async (req, res) => {
  const contact = new Contact(req.body);
  try {
    await contact.save();
    return res.status(200).json(contact);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// LIST - get all contacts (GET /api/contacts)
const list = async (req, res) => {
  try {
    let contacts = await Contact.find();
    res.json(contacts);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// FIND BY ID - runs automatically for any route with :contactId
// It finds the contact and stores it in req.contact for read/update/remove
const contactByID = async (req, res, next, id) => {
  try {
    let contact = await Contact.findById(id);
    if (!contact)
      return res.status(400).json({
        error: "Contact not found",
      });
    req.contact = contact;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve contact",
    });
  }
};

// READ - get one contact by id (GET /api/contacts/:contactId)
const read = (req, res) => {
  return res.json(req.contact);
};

// UPDATE - update one contact by id (PUT /api/contacts/:contactId)
const update = async (req, res) => {
  try {
    let contact = req.contact;
    contact = extend(contact, req.body);
    await contact.save();
    res.json(contact);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// REMOVE - delete one contact by id (DELETE /api/contacts/:contactId)
const remove = async (req, res) => {
  try {
    let contact = req.contact;
    await contact.deleteOne();
    res.json(contact);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// REMOVE ALL - delete every contact (DELETE /api/contacts)
const removeAll = async (req, res) => {
  try {
    let result = await Contact.deleteMany({});
    res.json({
      message: result.deletedCount + " contact(s) deleted",
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

export default { create, list, contactByID, read, update, remove, removeAll };