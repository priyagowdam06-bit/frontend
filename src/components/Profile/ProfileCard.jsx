import {
  Card,
  CardContent,
  Typography,
  Grid,
  Avatar,
  Chip,
  Divider,
  Stack,
  Box,
  Button,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import BloodtypeIcon from "@mui/icons-material/Bloodtype";
import MedicalInformationIcon from "@mui/icons-material/MedicalInformation";
import HomeIcon from "@mui/icons-material/Home";
import EditIcon from "@mui/icons-material/Edit";

export default function ProfileCard({
  child,
  onEdit,
}) {
  if (!child) return null;

  return (
    <Card
      elevation={4}
      sx={{
        borderRadius: 3,
        p: 2,
      }}
    >
      <CardContent>

        {/* Header */}

        <Stack
          direction="row"
          spacing={3}
          alignItems="center"
        >
          <Avatar
            src={child.photo}
            sx={{
              width: 90,
              height: 90,
              bgcolor: "primary.main",
              fontSize: 40,
            }}
          >
            {!child.photo && <PersonIcon fontSize="large" />}
          </Avatar>

          <Box>
            <Typography variant="h5" fontWeight="bold">
              {child.childName}
            </Typography>

            <Typography color="text.secondary">
              Device ID : {child.deviceId}
            </Typography>

            <Chip
              label={child.status}
              color={
                child.status === "Active"
                  ? "success"
                  : "error"
              }
              sx={{ mt: 1 }}
            />
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Information */}

        <Grid container spacing={2}>

          <Grid item xs={12} md={6}>
            <Typography>
              <strong>Age :</strong> {child.age}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography>
              <strong>Gender :</strong> {child.gender}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography>
              <BloodtypeIcon
                sx={{
                  mr: 1,
                  verticalAlign: "middle",
                }}
              />

              {child.bloodGroup}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography>
              <MedicalInformationIcon
                sx={{
                  mr: 1,
                  verticalAlign: "middle",
                }}
              />

              {child.autismLevel}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography>
              <PersonIcon
                sx={{
                  mr: 1,
                  verticalAlign: "middle",
                }}
              />

              Guardian : {child.guardianName}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography>
              <PhoneIcon
                sx={{
                  mr: 1,
                  verticalAlign: "middle",
                }}
              />

              {child.guardianPhone}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography>
              <EmailIcon
                sx={{
                  mr: 1,
                  verticalAlign: "middle",
                }}
              />

              {child.guardianEmail}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography>
              <PhoneIcon
                sx={{
                  mr: 1,
                  verticalAlign: "middle",
                }}
              />

              Emergency Contact :
              {" "}
              {child.emergencyContact}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography>
              <HomeIcon
                sx={{
                  mr: 1,
                  verticalAlign: "middle",
                }}
              />

              {child.address}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography
              variant="subtitle1"
              fontWeight="bold"
            >
              Medical Notes
            </Typography>

            <Typography color="text.secondary">
              {child.medicalNotes}
            </Typography>
          </Grid>

        </Grid>

        <Divider sx={{ my: 3 }} />

        <Button
          variant="contained"
          startIcon={<EditIcon />}
          onClick={onEdit}
        >
          Edit Profile
        </Button>

      </CardContent>
    </Card>
  );
}