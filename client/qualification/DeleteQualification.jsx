import React, { useState } from "react";
import {
  IconButton,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import auth from "../lib/auth-helper.js";
import { remove } from "./api-qualification.js";

// Delete button + "are you sure?" popup for a qualification
export default function DeleteQualification(props) {
  // Controls the popup (true = show it)
  const [open, setOpen] = useState(false);

  // Gets the signed-in user's token
  const jwt = auth.isAuthenticated();

  // Opens the popup
  const clickButton = () => {
    setOpen(true);
  };

  // Runs when Confirm is clicked - deletes the qualification in the backend
  const deleteQualification = () => {
    remove({ qualificationId: props.qualification._id }, { t: jwt.token }).then((data) => {
      if (data.error) {
        console.error(data.error);
      } else {
        setOpen(false);
        props.onRemove(props.qualification); // removes it from the list on the page
      }
    });
  };

  // Closes the popup
  const handleRequestClose = () => {
    setOpen(false);
  };

  return (
    <>
      <IconButton aria-label="Delete" onClick={clickButton} color="error">
        <DeleteIcon />
      </IconButton>

      <Dialog open={open} onClose={handleRequestClose}>
        <DialogTitle>Delete {props.qualification.title}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Confirm to delete the qualification <strong>{props.qualification.title}</strong>.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleRequestClose} color="primary">
            Cancel
          </Button>
          <Button onClick={deleteQualification} color="error" autoFocus>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}