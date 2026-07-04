import { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent, Typography, Grid, Paper, IconButton, Button,Box } from "@mui/material";
import { Plus, X } from "lucide-react";
import DeleteConfirmationDialog from "./common/delete-modal";
import AddDataModal from "./common/add-modal";

export default function StickyWall() {
  const [notes, setNotes] = useState([]);
  const [deleteId, setDeleteId] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/notes")
      .then(response => {
        console.log("API Response:", response.data); // Debugging
        setNotes(Array.isArray(response.data) ? response.data : []); // Ensure it's an array
      })
      .catch(error => console.error("Error fetching notes:", error));
  }, []);

  const updateNote = (id, updatedData) => {
    axios.put(`http://localhost:5000/api/notes/${id}`, updatedData)
      .then(response => {
        setNotes(prevNotes => prevNotes.map(n => (n._id === id ? response.data : n)));
      })
      .catch(error => console.error("Error updating note:", error));
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setOpenDialog(true);
  };

  const handleAddTask = () => setModalOpen(true);

  const handleCardClick = (note) => {
    setSelectedNote(note);
    setModalOpen(true);
  };

  const handleDragStart = (e, id) => e.dataTransfer.setData("id", id);

  const handleDrop = (e, newStatus) => {
    const id = e.dataTransfer.getData("id");
    const noteToUpdate = notes.find(n => n._id === id);
    if (noteToUpdate) {
      updateNote(id, { ...noteToUpdate, status: newStatus });
    }
  };

  const categories = [
    { title: "To Do", status: "todo" },
    { title: "In Progress", status: "inProgress" },
    { title: "Done", status: "done" }
  ];

  return (
    <Paper
  elevation={3}
  sx={{
    backgroundColor: "#F4F5F7",
    minHeight: "100vh",
    padding: 2,
  }}
>
  {/* Header Section */}
  <Paper
    sx={{
      backgroundColor: "#0747A6",
      padding: 2,
      borderRadius: 2,
      marginBottom: 3,
      display: "flex",
      justifyContent: "space-between",
    }}
  >
    <Typography variant="h4" fontWeight="bold" color="white">
      List Of Tasks
    </Typography>
    <Button
      variant="contained"
      sx={{
        backgroundColor: "#FFF",
        color: "#0747A6",
        "&:hover": { backgroundColor: "#E0E0E0" },
      }}
      onClick={handleAddTask}
    >
      <Plus size={20} style={{ marginRight: 8 }} /> Add Task
    </Button>
  </Paper>

  {/* Container for Task Categories */}
  <Box sx={{ display: "flex", gap: 3, justifyContent: "center" }}>
    {categories.map((category) => (
      <Paper
        key={category.status}
        elevation={2}
        sx={{
          width: "30%",
          backgroundColor: "#EBECF0",
          borderRadius: 2,
          padding: 3,
          minHeight: "400px",
        }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => handleDrop(e, category.status)}
      >
        {/* Column Header */}
        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ paddingBottom: 2, color: "#172B4D", textAlign: "center" }}
        >
          {category.title}
        </Typography>

        {/* Notes List */}
        <Box sx={{ overflowY: "auto", minHeight: "300px" }}>
          {notes.filter((note) => note.status === category.status).map((note) => (
            <Card
              key={note._id}
              sx={{
                backgroundColor:
                  note.status === "done"
                    ? "#E8F5E9"
                    : note.status === "in-progress"
                    ? "#FFF8E1"
                    : "#E3F2FD",
                padding: 2,
                marginBottom: 2,
                minHeight: "150px", // Increased height
                boxShadow: 4,
                cursor: note.status === "done" ? "default" : "grab",
                borderLeft: `6px solid ${
                  note.status === "done"
                    ? "#1B5E20"
                    : note.status === "in-progress"
                    ? "#E65100"
                    : "#0D47A1"
                }`,
                "&:hover": {
                  transform: "scale(1.03)",
                  boxShadow: 6,
                },
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between", // Aligns icon at bottom
              }}
              draggable
              onDragStart={(e) => handleDragStart(e, note._id)}
              onClick={() => handleCardClick(note)}
            >
              {/* Delete Button */}
              {note.status !== "done" && (
                <IconButton
                  size="small"
                  onClick={(event) => {
                    event.stopPropagation();
                    handleDeleteClick(note._id);
                  }}
                  sx={{
                 
                  }}
                >
                  <X size={16} />
                </IconButton>
              )}

              <CardContent sx={{ flexGrow: 1 }}>
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  sx={{
                    cursor: note.status === "done" ? "default" : "pointer",
                    textDecoration: note.status === "done" ? "line-through" : "none",
                  }}
                >
                  {note.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    cursor: note.status === "done" ? "default" : "pointer",
                    textDecoration: note.status === "done" ? "line-through" : "none",
                  }}
                >
                  {note.content}
                </Typography>
              </CardContent>

              {/* Assigned Icon at Bottom Right */}
              <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", padding: 1 }}>
              </Box>
            </Card>
          ))}
        </Box>
      </Paper>
    ))}
  </Box>

  {/* Delete Confirmation Modal */}
  <DeleteConfirmationDialog
    open={openDialog}
    onClose={() => setOpenDialog(false)}
    setOpenDialog={setOpenDialog}
    notes={notes}
    setNotes={setNotes}
    deleteId={deleteId}
  />

  {/* Add/Edit Task Modal */}
  <AddDataModal
    open={modalOpen}
    onClose={() => {
      setModalOpen(false);
      setSelectedNote(null);
    }}
    setModalOpen={setModalOpen}
    notes={notes}
    setNotes={setNotes}
    selectedNote={selectedNote}
  />
</Paper>

  
  );
}
