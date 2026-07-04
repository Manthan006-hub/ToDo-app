import { Dialog, DialogActions, DialogContent, DialogTitle, Button, TextField, MenuItem, Box, Typography } from "@mui/material";
import { useState, useEffect } from "react";
import axios from "axios";
// import { PriorityHigh, LowPriority, PriorityMedium } from "@mui/icons-material";

export default function AddDataModal({ open, onClose, setNotes, notes, setModalOpen, selectedNote }) {
    const [title, setTitle] = useState(selectedNote?.title || "");
    const [content, setContent] = useState(selectedNote?.content || "");
    const [priority, setPriority] = useState(selectedNote?.priority || "Medium");
    const [titleError, setTitleError] = useState(false);

    useEffect(() => {
      if (selectedNote) {
        setTitle(selectedNote.title);
        setContent(selectedNote.content);
        setPriority(selectedNote.priority || "Medium");
      } else {
        setTitle("");
        setContent("");
        setPriority("Medium");
      }
    }, [selectedNote]);

    const handleSave = () => {
      if (title.trim() === "") {
        setTitleError(true);
        return;
      }
      setTitleError(false);

      if (selectedNote) {
        axios.put(`http://localhost:5000/api/notes/${selectedNote._id}`, { title, content, priority })
          .then(response => {
            setNotes(notes.map(n => (n._id === selectedNote._id ? response.data : n)));
          })
          .catch(error => console.error("Error updating note:", error));
      } else {
        axios.post("http://localhost:5000/api/notes", { title, content, priority, status: "todo" })
          .then(response => setNotes([...notes, response.data]))
          .catch(error => console.error("Error adding note:", error));
      }

      setModalOpen(false);
    };

    // const priorityIcons = {
    //   High: <PriorityHigh sx={{ color: "red" }} />, 
    //   Medium: <PriorityMedium sx={{ color: "orange" }} />, 
    //   Low: <LowPriority sx={{ color: "green" }} />
    // };

    return (
      <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        <DialogTitle>{selectedNote ? "Edit Task" : "Add New Task"}</DialogTitle>
        <DialogContent>
          <Box display="flex" gap={2}>
            <Box flex={3}>
              <TextField
                fullWidth
                label="Title"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (e.target.value.trim() !== "") setTitleError(false);
                }}
                margin="dense"
                error={titleError}
                helperText={titleError ? "Title cannot be empty" : ""}
                InputProps={{
                  style: { fontWeight: "bold", fontSize: "1.2rem" },
                }}
                disabled={selectedNote?.status === "done"}
              />
              <TextField
                fullWidth
                label="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                margin="dense"
                multiline
                rows={4}
                InputProps={{
                  style: { fontSize: "1rem" },
                }}
                disabled={selectedNote?.status === "done"}
              />
            </Box>
            <Box flex={1} bgcolor="#f5f5f5" p={2} borderRadius={2}>
              <Typography variant="subtitle1" fontWeight="bold">Task Details</Typography>
              {/* <Box display="flex" alignItems="center" gap={1} mt={1}>
                {priorityIcons[priority]}
                <TextField
                  select
                  fullWidth
                  label="Priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  margin="dense"
                  disabled={selectedNote?.status === "done"}
                >
                  <MenuItem value="High">High</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="Low">Low</MenuItem>
                </TextField>
              </Box> */}
              <Typography variant="body2" color="textSecondary" mt={2}>Assigned To: John Doe</Typography>
              <Typography variant="body2" color="textSecondary" mt={1}>Category: Work</Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} color="primary" disabled={selectedNote?.status === "done"}>Save</Button>
        </DialogActions>
      </Dialog>
    );
}
