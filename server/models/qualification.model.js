import mongoose from "mongoose";

// Education / Qualification schema - matches the "qualifications" collection
const QualificationSchema = new mongoose.Schema({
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

// "Qualification" model -> Mongoose uses the "qualifications" collection
export default mongoose.model("Qualification", QualificationSchema);