import React, { useState } from "react";
import {
  Card,
  CardActions,
  CardContent,
  Button,
  TextField,
  Typography,
} from "@mui/material";
import auth from "../lib/auth-helper.js";
import { create } from "./api-qualification.js";
import { Link, Navigate } from "react-router-dom";

// Form for the Admin to ADD a new qualification
export default function NewQualification() {
  // State: stores what the Admin types
  const [values, setValues] = useState({
    title: "",
    firstname: "",
    lastname: "",
    email: "",
    completion: "",
    description: "",
    redirect: false,
    error: "",
  });

  // Gets the signed-in user's token
  const jwt = auth.isAuthenticated();

  // Updates the state every time the Admin types
  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value });
  };

  // Runs when Submit is clicked - sends the qualification to the backend
  const clickSubmit = () => {
    const qualification = {
      title: values.title || undefined,
      firstname: values.firstname || undefined,
      lastname: values.lastname || undefined,
      email: values.email || undefined,
      completion: values.completion || undefined,
      description: values.description || undefined,
    };
    create({ t: jwt.token }, qualification).then((data) => {
      if (data.error) {
        setValues({ ...values, error: data.error });
      } else {
        setValues({ ...values, error: "", redirect: true });
      }
    });
  };

  // After saving, go back to the Education page
  if (values.redirect) {
    return <Navigate to={"/education"} />;
  }

  return (
    <Card sx={{ maxWidth: 600, margin: "auto", textAlign: "center", mt: 5, pb: 2 }}>
      <CardContent>
        <Typography variant="h6" component="h2" sx={{ mt: 2 }}>
          New Qualification
        </Typography>
        <TextField id="title" label="Title" sx={{ width: 400 }}
          value={values.title} onChange={handleChange("title")} margin="normal" />
        <br />
        <TextField id="firstname" label="First Name" sx={{ width: 400 }}
          value={values.firstname} onChange={handleChange("firstname")} margin="normal" />
        <br />
        <TextField id="lastname" label="Last Name" sx={{ width: 400 }}
          value={values.lastname} onChange={handleChange("lastname")} margin="normal" />
        <br />
        <TextField id="email" type="email" label="Email" sx={{ width: 400 }}
          value={values.email} onChange={handleChange("email")} margin="normal" />
        <br />
        <TextField id="completion" type="date" label="Completion Date" sx={{ width: 400 }}
          value={values.completion} onChange={handleChange("completion")} margin="normal"
          slotProps={{ inputLabel: { shrink: true } }} />
        <br />
        <TextField id="description" label="Description" multiline rows={3} sx={{ width: 400 }}
          value={values.description} onChange={handleChange("description")} margin="normal" />
        <br />
        {values.error && (
          <Typography component="p" color="error">
            {values.error}
          </Typography>
        )}
      </CardContent>
      <CardActions sx={{ justifyContent: "center" }}>
        <Button color="primary" variant="contained" onClick={clickSubmit}>
          Submit
        </Button>
        <Link to="/education" style={{ textDecoration: "none" }}>
          <Button variant="contained">Cancel</Button>
        </Link>
      </CardActions>
    </Card>
  );
}