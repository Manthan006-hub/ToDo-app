import React from "react";
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button } from "@mui/material";
import axios from "axios";

export default function DeleteConfirmationDialog({ open, onClose,setNotes,deleteId ,setOpenDialog}) {
    const confirmDelete = () => {
        axios.delete(`http://localhost:5000/api/notes/${deleteId}`)
          .then(() => {
            setNotes(prevNotes => prevNotes.filter(n => n._id !== deleteId));
          })
          .catch(error => console.error("Error deleting note:", error));
          setOpenDialog(false); 
      };
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Confirm Deletion</DialogTitle>
      <DialogContent>
        <DialogContentText>Are you sure you want to delete this task?</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={confirmDelete} color="error">Delete</Button>
      </DialogActions>
    </Dialog>
  );
}
