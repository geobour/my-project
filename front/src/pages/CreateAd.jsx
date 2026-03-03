import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  MenuItem,
  List,
  ListItem,
  ListItemButton,
  CircularProgress,
  useTheme,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAutocomplete } from "../hooks/useAutoComplete";
import { useCreateAd } from "../hooks/useAds";
import ConfirmModal from "../components/ConfirmModal";
import CustomButton from "../components/CustomButton";
import { adSchema } from "../utils/yupAdSchema";

export default function CreateAd() {
  const navigate = useNavigate();
  const theme = useTheme();
  const [openDropdown, setOpenDropdown] = useState(false);
  const [areaInput, setAreaInput] = useState("");
  const [debouncedAreaInput, setDebouncedAreaInput] = useState(areaInput);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const { data: suggestions = [], isFetching } =
    useAutocomplete(debouncedAreaInput);
  const createAd = useCreateAd();

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedAreaInput(areaInput), 500);
    return () => clearTimeout(handler);
  }, [areaInput]);

  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: "",
      type: "",
      price: "",
      description: "",
      bedrooms: "",
      bathrooms: "",
      levels: "",
      areaPlaceId: "",
    },
    resolver: yupResolver(adSchema),
  });

  const onSubmit = async (data) => {
    if (!selected) {
      alert("Please select an area from the dropdown");
      return;
    }

    const payload = {
      title: data.title,
      type: data.type,
      price: data.price ? Number(data.price) : null,
      description: data.description || "",
      bedrooms: data.bedrooms ? Number(data.bedrooms) : null,
      bathrooms: data.bathrooms ? Number(data.bathrooms) : null,
      levels: data.levels ? Number(data.levels) : null,
      areaPlaceId: data.areaPlaceId,
      areaName: selected.mainText,
      mainText: selected.mainText,
      secondaryText: selected.secondaryText,
    };

    createAd.mutate(payload, {
      onSuccess: () => navigate("/"),
      onError: (error) => console.error(error),
    });
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          p: theme.spacing(1),
          bgcolor: theme.palette.background.default,
        }}
      >
        <Card
          sx={{
            width: "100%",
            minWidth: 300,
            maxWidth: 700,
            mt: theme.spacing(1),
            boxShadow: theme.shadows[3],
          }}
        >
          <CardContent>
            <Box
              component="form"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: theme.spacing(2),
              }}
            >
              <Typography
                variant="h5"
                fontWeight={theme.typography.fontWeightMedium}
              >
                Add New Property
              </Typography>

              <Box sx={{ display: "flex", gap: theme.spacing(2) }}>
                <TextField
                  label="Title"
                  {...register("title")}
                  error={!!errors.title}
                  helperText={errors.title?.message}
                  fullWidth
                />
                <TextField
                  select
                  label="Type"
                  {...register("type")}
                  error={!!errors.type}
                  helperText={errors.type?.message}
                  fullWidth
                >
                  <MenuItem value="house">House</MenuItem>
                  <MenuItem value="rent">Rent</MenuItem>
                  <MenuItem value="buy">Buy</MenuItem>
                  <MenuItem value="exchange">Exchange</MenuItem>
                  <MenuItem value="donation">Donation</MenuItem>
                </TextField>
              </Box>

              <Controller
                control={control}
                name="areaPlaceId"
                render={({ field }) => (
                  <Box sx={{ position: "relative" }}>
                    <TextField
                      label="Area"
                      value={areaInput}
                      onChange={(e) => {
                        setAreaInput(e.target.value);
                        field.onChange("");
                        setOpenDropdown(e.target.value.length >= 3);
                        setSelected(null);
                      }}
                      onBlur={() =>
                        setTimeout(() => setOpenDropdown(false), 150)
                      }
                      fullWidth
                      error={!!errors.areaPlaceId}
                      helperText={errors.areaPlaceId?.message}
                      required
                    />
                    {isFetching && (
                      <CircularProgress
                        size={20}
                        sx={{
                          position: "absolute",
                          top: theme.spacing(2.2),
                          right: theme.spacing(1),
                        }}
                      />
                    )}
                    {openDropdown && suggestions.length > 0 && (
                      <Card
                        sx={{
                          position: "absolute",
                          zIndex: 10,
                          width: "100%",
                          maxHeight: 250,
                          overflowY: "auto",
                          bgcolor: theme.palette.background.paper,
                          boxShadow: theme.shadows[3],
                        }}
                      >
                        <List>
                          {suggestions.map((item) => (
                            <ListItem key={item.placeId} disablePadding>
                              <ListItemButton
                                onClick={() => {
                                  setAreaInput(item.mainText);
                                  field.onChange(item.placeId);
                                  setSelected(item);
                                  setOpenDropdown(false);
                                }}
                              >
                                <Box>
                                  <Typography fontWeight="medium">
                                    {item.mainText}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {item.secondaryText}
                                  </Typography>
                                </Box>
                              </ListItemButton>
                            </ListItem>
                          ))}
                        </List>
                      </Card>
                    )}
                  </Box>
                )}
              />

              <Box sx={{ display: "flex", gap: theme.spacing(2) }}>
                <TextField
                  label="Price in Euros"
                  type="number"
                  {...register("price")}
                  error={!!errors.price}
                  helperText={errors.price?.message}
                  fullWidth
                />
                <TextField
                  label="Bedrooms"
                  type="number"
                  {...register("bedrooms")}
                  error={!!errors.bedrooms}
                  helperText={errors.bedrooms?.message}
                  fullWidth
                />
              </Box>

              <Box sx={{ display: "flex", gap: theme.spacing(2) }}>
                <TextField
                  label="Bathrooms"
                  type="number"
                  {...register("bathrooms")}
                  error={!!errors.bathrooms}
                  helperText={errors.bathrooms?.message}
                  fullWidth
                />
                <TextField
                  label="Levels"
                  type="number"
                  {...register("levels")}
                  error={!!errors.levels}
                  helperText={errors.levels?.message}
                  fullWidth
                />
              </Box>

              <TextField
                label="Extra description"
                {...register("description")}
                multiline
                rows={4}
                fullWidth
              />

              {createAd.isError && (
                <Typography color="error">Failed to submit ad</Typography>
              )}

              <Box
                sx={{
                  display: "flex",
                  gap: theme.spacing(2),
                  justifyContent: "flex-end",
                }}
              >
                <CustomButton
                  text="Cancel"
                  variant="outlined"
                  onClick={() => setConfirmOpen(true)}
                />
                <CustomButton
                  text={isSubmitting ? "Submitting..." : "Submit"}
                  variant="contained"
                  type="submit"
                  disabled={isSubmitting}
                />
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>

      <ConfirmModal
        open={confirmOpen}
        title="Cancel Ad Creation"
        message="Are you sure you want to cancel? Unsaved changes will be lost."
        onConfirm={() => navigate("/")}
        onClose={() => setConfirmOpen(false)}
      />
    </>
  );
}
