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
import { read, update } from "./api-contact.js";
import { Link, Navigate, useParams } from "react-router-dom";

// Form for the Admin to EDIT a contact message
export default function EditContact() {
  // Gets the id from the web address (/contact/edit/:contactId)
  const { contactId } = useParams();

  // State: stores the form values
  const [values, setValues] = useState({
    firstname: "",
    lastname: "",
    contactNumber: "",
    email: "",
    message: "",
    redirect: false,
    error: "",
  });

  // Gets the signed-in user's token
  const jwt = auth.isAuthenticated();

  // When the page opens, load the message and fill in the form
  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    read({ contactId: contactId }, { t: jwt.token }, signal).then((data) => {
      if (!data) return; // the request was cancelled, so do nothing
      if (data.error) {
        setValues((prev) => ({ ...prev, error: data.error }));
      } else {
        setValues((prev) => ({
          ...prev,
          firstname: data.firstname || "",
          lastname: data.lastname || "",
          contactNumber: data.contactNumber || "",
          email: data.email || "",
          message: data.message || "",
        }));
      }
    });
    return function cleanup() {
      abortController.abort();
    };
  }, [contactId]);

  // Updates the state every time the Admin types
  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value });
  };

  // Runs when Update is clicked - sends the changes to the backend
  const clickSubmit = () => {
    const contact = {
      firstname: values.firstname || undefined,
      lastname: values.lastname || undefined,
      contactNumber: values.contactNumber || undefined,
      email: values.email || undefined,
      message: values.message || undefined,
    };
    update({ contactId: contactId }, { t: jwt.token }, contact).then((data) => {
      if (data.error) {
        setValues({ ...values, error: data.error });
      } else {
        setValues({ ...values, error: "", redirect: true });
      }
    });
  };

  // After saving, go back to the Messages page
  if (values.redirect) {
    return <Navigate to={"/messages"} />;
  }

  return (
    <Card sx={{ maxWidth: 600, margin: "auto", textAlign: "center", mt: 5, pb: 2 }}>
      <CardContent>
        <Typography variant="h6" component="h2" sx={{ mt: 2 }}>
          Edit Contact Message
        </Typography>
        <TextField id="firstname" label="First Name" sx={{ width: 400 }}
          value={values.firstname} onChange={handleChange("firstname")} margin="normal" />
        <br />
        <TextField id="lastname" label="Last Name" sx={{ width: 400 }}
          value={values.lastname} onChange={handleChange("lastname")} margin="normal" />
        <br />
        <TextField id="contactNumber" label="Contact Number" sx={{ width: 400 }}
          value={values.contactNumber} onChange={handleChange("contactNumber")} margin="normal" />
        <br />
        <TextField id="email" type="email" label="Email" sx={{ width: 400 }}
          value={values.email} onChange={handleChange("email")} margin="normal" />
        <br />
        <TextField id="message" label="Message" multiline rows={4} sx={{ width: 400 }}
          value={values.message} onChange={handleChange("message")} margin="normal" />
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
        <Link to="/messages" style={{ textDecoration: "none" }}>
          <Button variant="contained">Cancel</Button>
        </Link>
      </CardActions>
    </Card>
  );
}