import { useNavigate } from "react-router-dom";
import DataWrapper from "../components/DataWrapper";
import SearchBar from "../components/SearchBar";
import CustomButton from "../components/CustomButton";
import { Box, Grid, Typography } from "@mui/material";
import { useAds } from "../hooks/useAds";
import AdCard from "../components/AdCard";

export default function Home() {
  const navigate = useNavigate();
  const { data: ads, isLoading, isError, error } = useAds();

  return (
    <DataWrapper
      data={ads || []}
      isLoading={isLoading}
      isError={isError}
      error={error}
    >
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          mb: 2,
          px: 2,
          pt: 2,
        }}
      >
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <Box sx={{ flex: 1 }}>
            <SearchBar />
          </Box>
          <Box sx={{ display: "flex", gap: 2, flexShrink: 0 }}>
            <CustomButton text="Search" variant="outlined" color="secondary" />
            <CustomButton
              text="Add Ad"
              variant="outlined"
              color="secondary"
              onClick={() => navigate("/add")}
            />
          </Box>
        </Box>

        <Grid container spacing={3} justifyContent="center">
          {ads && ads.length > 0 ? (
            ads.map((ad) => (
              <Grid
                item
                key={ad.id}
                xs={12}
                sm={6}
                md={4}
                lg={3}
                sx={{ display: "flex", justifyContent: "center" }}
              >
                <AdCard ad={ad} />
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Typography align="center" sx={{ mt: 4 }}>
                No ads found.
              </Typography>
            </Grid>
          )}
        </Grid>

        <Box sx={{ flex: 1 }} />
      </Box>
    </DataWrapper>
  );
}
