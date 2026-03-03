import React, { useMemo, useState, createContext } from "react";
import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";

export const ColorModeContext = createContext({
  toggleColorMode: () => {},
  mode: "light",
});

export default function ThemeProviderWrapper({ children }) {
  const [mode, setMode] = useState("light");

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () =>
        setMode((prev) => (prev === "light" ? "dark" : "light")),
      mode,
    }),
    [mode],
  );

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: "#e2c625" },
          secondary: { main: "#bf842d" },
          background: {
            default: mode === "light" ? "#f5f5f5" : "#121212",
            paper: mode === "light" ? "#fff" : "#1d1d1d",
          },
          text: {
            primary: mode === "light" ? "#222222" : "#f5f5f5",
            secondary: mode === "light" ? "#555555" : "#cccccc",
          },
        },
        typography: {
          fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
          h1: { fontSize: "2.5rem", fontWeight: 700 },
          h2: { fontSize: "2rem", fontWeight: 600 },
          h3: { fontSize: "1.75rem", fontWeight: 500 },
          h4: { fontSize: "1.5rem", fontWeight: 500 },
          h5: { fontSize: "1.25rem", fontWeight: 500 },
          h6: { fontSize: "1rem", fontWeight: 500 },
          button: { textTransform: "none", fontWeight: 600 },
          body1: { fontSize: "1rem" },
          body2: { fontSize: "0.875rem" },
        },
        shape: {
          borderRadius: 12,
        },
      }),
    [mode],
  );

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
