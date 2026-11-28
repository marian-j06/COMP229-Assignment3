import React, { useState, useEffect } from "react";
import {
  Card,
  CardActions,
  CardContent,
  Button,
  TextField,
  Typography,
} from "@mui/material";
import auth from "../lib/auth-helper.js";
import { read, update } from "./api-qualification.js";
import { Link, Navigate, useParams } from "react-router-dom";

// Form for the Admin to EDIT a qualification
export default function EditQualification() {
  // Gets the id from the web address (/education/edit/:qualificationId)
  const { qualificationId } = useParams();

  // State: stores the form values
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

  // When the page opens, load the qualification and fill in the form
  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    read({ qualificationId: qualificationId }, signal).then((data) => {
      if (!data) return; // the request was cancelled, so do nothing
      if (data.error) {
        setValues((prev) => ({ ...prev, error: data.error }));
      } else {
        setValues((prev) => ({
          ...prev,
          title: data.title || "",
          firstname: data.firstname || "",
          lastname: data.lastname || "",
          email: data.email || "",
          // The date box needs "YYYY-MM-DD", so we keep only the first 10 characters
          completion: data.completion ? data.completion.substring(0, 10) : "",
          description: data.description || "",
        }));
      }
    });
    return function cleanup() {
      abortController.abort();
    };
  }, [qualificationId]);

  // Updates the state every time the Admin types
  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value });
  };

  // Runs when Update is clicked - sends the changes to the backend
  const clickSubmit = () => {
    const qualification = {
      title: values.title || undefined,
      firstname: values.firstname || undefined,
      lastname: values.lastname || undefined,
      email: values.email || undefined,
      completion: values.completion || undefined,
      description: values.description || undefined,
    };
    update({ qualificationId: qualificationId }, { t: jwt.token }, qualification).then((data) => {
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
          Edit Qualification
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
          Update
        </Button>
        <Link to="/education" style={{ textDecoration: "none" }}>
          <Button variant="contained">Cancel</Button>
        </Link>
      </CardActions>
    </Card>
  );
}