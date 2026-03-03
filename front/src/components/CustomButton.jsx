import React from "react";
import Button from "@mui/material/Button";

export default function CustomButton({
  text,
  onClick,
  sx,
  variant = "contained",
  color = "primary",
  ...props
}) {
  return (
    <Button
      onClick={onClick}
      variant={variant}
      color={color}
      sx={sx}
      {...props}
    >
      {text}
    </Button>
  );
}
