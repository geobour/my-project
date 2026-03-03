import React from "react";
import {
  CircularProgress,
  Box,
  Snackbar,
  Alert,
  Typography,
} from "@mui/material";

export default function DataWrapper({
  data,
  isLoading,
  isError,
  error,
  children,
}) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (isError) setOpen(true);
  }, [isError]);

  const handleClose = () => setOpen(false);

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <>
        <Snackbar open={open} autoHideDuration={4000} onClose={handleClose}>
          <Alert onClose={handleClose} severity="error" sx={{ width: "100%" }}>
            {error?.response?.data?.message ||
              error?.message ||
              "Something went wrong"}
          </Alert>
        </Snackbar>

        <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
          <Typography variant="h6" color="error">
            {error?.response?.data?.message ||
              error?.message ||
              "Something went wrong"}
          </Typography>
        </Box>
      </>
    );
  }

  // if (!data || data.length === 0) {
  //   return (
  //     <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
  //       <Typography variant="h6" color="text.secondary">
  //         No data found
  //       </Typography>
  //     </Box>
  //   );
  // }

  return <>{children}</>;
}
