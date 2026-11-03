import mongoose from "mongoose";

// Project schema - matches the "projects" collection
const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    trim: true,
    required: "Title is required",
  },
  firstname: {
    type: String,
    trim: true,
  },
  lastname: {
    type: String,
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    match: [/.+\@.+\..+/, "Please fill a valid email address"],
  },
  completion: {
    type: Date,
  },
  description: {
    type: String,
    trim: true,
  },
});

// "Project" model -> Mongoose uses the "projects" collection
export default mongoose.model("Project", ProjectSchema);