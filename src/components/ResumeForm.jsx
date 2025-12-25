import React from "react";
import { TextField, Typography, Grid, Paper } from "@mui/material";

function ResumeForm({ data, setData }) {
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <Paper elevation={3} style={{ padding: 20 }}>
      <Typography variant="h5" gutterBottom>
        Enter Your Details
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Full Name"
            name="name"
            value={data.name}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Title (e.g. Web Developer)"
            name="title"
            value={data.title}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Email"
            name="email"
            value={data.email}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Phone Number"
            name="phone"
            value={data.phone}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Professional Summary"
            name="summary"
            multiline
            rows={4}
            value={data.summary}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Skills (comma separated)"
            name="skills"
            multiline
            rows={2}
            value={data.skills}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Experience"
            name="experience"
            multiline
            rows={4}
            value={data.experience}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Education"
            name="education"
            multiline
            rows={3}
            value={data.education}
            onChange={handleChange}
          />
        </Grid>
      </Grid>
    </Paper>
  );
}

export default ResumeForm;
