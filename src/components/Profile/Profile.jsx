import { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Container,
  Snackbar,
  Alert,
  Stack,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import ProfileCard from "./ProfileCard";
import ProfileForm from "./ProfileForm";

import {
  getAllChildren,
  createChild,
  updateChild,
  deleteChild,
} from "../../services/profileService";

export default function Profile() {
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openForm, setOpenForm] = useState(false);
  const [selectedChild, setSelectedChild] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const loadChildren = async () => {
    try {
      setLoading(true);

      const response = await getAllChildren();

      setChildren(response || []);
    } catch (error) {
      console.error(error);

      setSnackbar({
        open: true,
        message: "Failed to load child profiles",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadChildren();
  }, []);

  const handleCreate = () => {
    setSelectedChild(null);
    setOpenForm(true);
  };

  const handleClose = () => {
    setSelectedChild(null);
    setOpenForm(false);
  };

  const handleSubmit = async (data) => {
    try {
      if (selectedChild) {
        await updateChild(selectedChild._id, data);
      } else {
        await createChild(data);
      }

      handleClose();
      loadChildren();

      setSnackbar({
        open: true,
        message: "Saved Successfully",
        severity: "success",
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete profile?")) return;

    await deleteChild(id);

    loadChildren();
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg">
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h4">
          Child Profiles
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreate}
        >
          Add Child
        </Button>
      </Stack>

      <Stack spacing={3}>
        {children.map((child) => (
          <ProfileCard
            key={child._id}
            child={child}
            onEdit={() => {
              setSelectedChild(child);
              setOpenForm(true);
            }}
            onDelete={() => handleDelete(child._id)}
          />
        ))}
      </Stack>

      <ProfileForm
        open={openForm}
        handleClose={handleClose}
        handleSubmit={handleSubmit}
        initialData={selectedChild}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() =>
          setSnackbar({
            ...snackbar,
            open: false,
          })
        }
      >
        <Alert severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}