import React from "react";
import { Typography, Chip, Box } from "@mui/material";
import styles from "./ResumePreview.module.css";

function ResumePreview({ data }) {
  const skillsArray = data.skills ? data.skills.split(",").map(s => s.trim()) : [];

  return (
    <Box className={styles.previewCard}>
      <Typography variant="h4" fontWeight="bold">
        {data.name || "Your Name"}
      </Typography>
      <Typography variant="subtitle1" gutterBottom color="textSecondary">
        {data.title || "Your Title"}
      </Typography>

      <Typography variant="body2" gutterBottom color="textSecondary">
        {data.email || "email@example.com"} | {data.phone || "123-456-7890"}
      </Typography>

      <Box className={styles.section}>
        <Typography className={styles.sectionTitle}>Professional Summary</Typography>
        <Typography className={styles.sectionText}>
          {data.summary || "Your summary will appear here."}
        </Typography>
      </Box>

      <Box className={styles.section}>
        <Typography className={styles.sectionTitle}>Skills</Typography>
        <Box className={styles.skillsStack}>
          {skillsArray.length > 0
            ? skillsArray.map((skill, i) => (
                <Chip key={i} label={skill} className={styles.chip} />
              ))
            : <Typography className={styles.sectionText}>List your skills here.</Typography>}
        </Box>
      </Box>

      <Box className={styles.section}>
        <Typography className={styles.sectionTitle}>Experience</Typography>
        <Typography className={styles.sectionText}>
          {data.experience || "Your experience will appear here."}
        </Typography>
      </Box>

      <Box className={styles.section}>
        <Typography className={styles.sectionTitle}>Education</Typography>
        <Typography className={styles.sectionText}>
          {data.education || "Your education details will appear here."}
        </Typography>
      </Box>
    </Box>
  );
}

export default ResumePreview;
