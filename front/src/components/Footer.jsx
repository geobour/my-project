import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "grey.500",
        color: "white",
        py: 1,
        textAlign: "center",
        mt: "auto",
      }}
    >
      <Typography variant="body1">
        © 2026 Project Code Chalenge. All rights reserved.
      </Typography>
    </Box>
  );
}
