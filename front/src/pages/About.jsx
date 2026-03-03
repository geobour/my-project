import React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

export default function About() {
  return (
    <Box>
      <Typography variant="h4">About</Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        This project uses a scalable architecture with Node Js, Express Js, Mysql, React, MUI, React Query and modern
        routing.
      </Typography>
    </Box>
  );
}
