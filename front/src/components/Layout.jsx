import React, { useContext } from "react";
import Box from "@mui/material/Box";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import Button from "@mui/material/Button";
import Footer from "./Footer";
import { Link, Outlet } from "react-router-dom";
import { ColorModeContext } from "../theme/ThemeProviderWrapper";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Layout() {
  const colorMode = useContext(ColorModeContext);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AppBar component="nav">
        <Toolbar>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, display: { xs: "none", sm: "block" } }}
          >
            Project CC
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center" }} />
          {navItems.map((item) => (
            <Button
              key={item.name}
              sx={{ color: "#fff" }}
              component={Link}
              to={item.path}
            >
              {item.name}
            </Button>
          ))}
          <Box sx={{ flex: 1 }} />
          <IconButton
            sx={{ ml: 1 }}
            onClick={colorMode.toggleColorMode}
            color="inherit"
          >
            {colorMode.mode === "dark" ? (
              <Brightness7Icon />
            ) : (
              <Brightness4Icon />
            )}
          </IconButton>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        <Outlet />
      </Box>
      <Footer />
    </Box>
  );
}
