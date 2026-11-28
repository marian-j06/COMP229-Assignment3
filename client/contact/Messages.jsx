import React, { useState, useEffect } from "react";
import {
  Paper,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Typography,
  Divider,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import auth from "../lib/auth-helper.js";
import { list } from "./api-contact.js";
import { Link } from "react-router-dom";
import DeleteContact from "./DeleteContact.jsx";

// Admin page that shows all contact messages
export default function Messages() {
  // Stores the messages from the database
  const [contacts, setContacts] = useState([]);
  const [error, setError] = useState("");

  // Gets the signed-in user's token
  const jwt = auth.isAuthenticated();

  // When the page opens, get all messages from the backend
  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    list({ t: jwt.token }, signal).then((data) => {
      if (!data) return; // the request was cancelled, so do nothing
      if (data.error) {
        setError(data.error); // for example "User is not an Admin"
      } else {
        setContacts(data);
      }
    });
    return function cleanup() {
      abortController.abort();
    };
  }, []);

  // After a delete, remove that message from the list on the page
  const removeContact = (contact) => {
    const updatedContacts = [...contacts];
    const index = updatedContacts.indexOf(contact);
    updatedContacts.splice(index, 1);
    setContacts(updatedContacts);
  };

  return (
    <Paper elevation={4} sx={{ maxWidth: 700, m: "auto", mt: 5, p: 3 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Contact Messages
      </Typography>

      {error && <Typography color="error">{error}</Typography>}
      {!error && contacts.length === 0 && <Typography>No messages yet.</Typography>}

      <List dense>
        {contacts.map((contact) => (
          <div key={contact._id}>
            <ListItem
              secondaryAction={
                <>
                  <Link to={"/contact/edit/" + contact._id}>
                    <IconButton aria-label="Edit" color="primary">
                      <EditIcon />
                    </IconButton>
                  </Link>
                  <DeleteContact contact={contact} onRemove={removeContact} />
                </>
              }
            >
              <ListItemText
                primary={contact.firstname + " " + contact.lastname + " - " + contact.email}
                secondary={contact.message}
              />
            </ListItem>
            <Divider />
          </div>
        ))}
      </List>
    </Paper>
  );
}