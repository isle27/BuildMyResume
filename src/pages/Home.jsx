import React, { useState } from "react";
import { Grid, Container, Typography } from "@mui/material";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";
import PDFButton from "../components/PDFButton";

function Home() {
  const [data, setData] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    summary: "",
    skills: "",
    experience: "",
    education: ""
  });

  return (
    <Container style={{ marginTop: 30 }}>
      <Typography variant="h3" align="center" gutterBottom>
        BuildMyResume
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <ResumeForm data={data} setData={setData} />
        </Grid>

        <Grid item xs={12} md={6}>
          <ResumePreview data={data} />
        </Grid>
      </Grid>
      <PDFButton data={data} />
    </Container>
  );
}

export default Home;
