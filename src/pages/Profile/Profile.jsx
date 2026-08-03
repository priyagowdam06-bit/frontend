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

import ProfileCard from "../../components/Profile/ProfileCard";
import ProfileForm from "../../components/Profile/ProfileForm";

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

      setChildren(response.data || []);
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

  const handleEdit = (child) => {
    setSelectedChild(child);
    setOpenForm(true);
  };

  const handleClose = () => {
    setOpenForm(false);
    setSelectedChild(null);
  };

  const handleSubmit = async (formData) => {
    try {
      if (selectedChild) {
        await updateChild(selectedChild._id, formData);

        setSnackbar({
          open: true,
          message: "Profile Updated Successfully",
          severity: "success",
        });
      } else {
        await createChild(formData);

        setSnackbar({
          open: true,
          message: "Profile Created Successfully",
          severity: "success",
        });
      }

      handleClose();
      loadChildren();
    } catch (error) {
      console.error(error);

      setSnackbar({
        open: true,
        message: "Operation Failed",
        severity: "error",
      });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this profile?")) return;

    try {
      await deleteChild(id);

      setSnackbar({
        open: true,
        message: "Profile Deleted",
        severity: "success",
      });

      loadChildren();
    } catch (error) {
      console.error(error);

      setSnackbar({
        open: true,
        message: "Delete Failed",
        severity: "error",
      });
    }
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        mt={8}
      >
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
        mb={4}
        mt={2}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
        >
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

      {children.length === 0 ? (
        <Typography align="center">
          No Child Profiles Found
        </Typography>
      ) : (
        <Stack spacing={3}>
          {children.map((child) => (
            <Box key={child._id}>
              <ProfileCard
                child={child}
                onEdit={() => handleEdit(child)}
              />

              <Box mt={1}>
                <Button
                  color="error"
                  variant="outlined"
                  onClick={() =>
                    handleDelete(child._id)
                  }
                >
                  Delete
                </Button>
              </Box>
            </Box>
          ))}
        </Stack>
      )}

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
        <Alert
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

    </Container>
  );
}