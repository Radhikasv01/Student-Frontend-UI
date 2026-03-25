import React, { useState, useEffect } from "react";
import axios from "axios";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import API_URL from "../Constant";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextareaAutosize,
  Typography,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";
import LayoutPage from "../Layouts/TimeSheetLayout";

const Task = () => {
  // State and hooks setup
  const [rowData, setRowData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  // Add other state variables

  // Fetch tasks, projects, and categories
  useEffect(() => {
    fetchTasks();
    fetchProjects();
    fetchCategories();
  }, []);

  // Other functions like fetchTasks(), handleEditOpen(), handleUpdateTask(), etc.

  // Function to send email to admin
  const handleSendMail = async () => {
    const emailData = {
      toEmail: "admin@example.com", // Replace with actual admin email
      subject: "Task Update Notification",
      body: "A task has been updated. Please check the details.",
    };

    try {
      const response = await axios.post(`${API_URL}api/Email/send`, emailData);
      alert(response.data); // Show success message
    } catch (error) {
      console.error("Error sending email:", error);
      alert("Failed to send email.");
    }
  };

  const columnDefs = [
    // Column definitions...
  ];

  return (
    <>
      <LayoutPage />
      <Box sx={{ width: "100%", height: "100vh", paddingLeft: "2px" }}>
        <div
          className="ag-theme-alpine"
          style={{ height: "470px", width: "100%", textAlign: "left" }}
        >
          <AgGridReact
            rowData={rowData}
            columnDefs={columnDefs}
            pagination={true}
            paginationPageSize={10}
          />
        </div>
        {/* Send Mail Button */}
        <Button
          variant="contained"
          color="primary"
          onClick={handleSendMail}
          style={{ marginTop: "20px" }}
        >
          Send Mail
        </Button>
      </Box>

      {/* Update Dialog */}
      {/* ...existing dialogs */}
    </>
  );
};

export default Task;
