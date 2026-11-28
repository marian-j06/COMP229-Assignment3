import mongoose from "mongoose";

// Contact schema - matches the "contacts" collection
const ContactSchema = new mongoose.Schema({
  firstname: {
    type: String,
    trim: true,
    required: "First name is required",
  },
  lastname: {
    type: String,
    trim: true,
    required: "Last name is required",
  },
  email: {
    type: String,
    trim: true,
    match: [/.+\@.+\..+/, "Please fill a valid email address"],
    required: "Email is required",
  },
  // Assignment 3 - extra fields from the contact form
  contactNumber: {
    type: String,
    trim: true,
  },
  message: {
    type: String,
    trim: true,
  },
});

// "Contact" model -> Mongoose uses the "contacts" collection
export default mongoose.model("Contact", ContactSchema);