import React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

export default function Contact() {
  return (
    <Box>
      <Typography variant="h4">Contact</Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        Contact us at contact@projectcc.dev
      </Typography>
    </Box>
  );
}
