import React, { useEffect, useState } from "react";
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
import { useNavigate, useParams } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAutocomplete } from "../hooks/useAutoComplete";
import { useUpdateAd, useAdByIdQuery, useDeleteAd } from "../hooks/useAds";
import { useQuery } from "@tanstack/react-query";
import ConfirmModal from "../components/ConfirmModal";
import CustomButton from "../components/CustomButton";
import { adSchema } from "../utils/yupAdSchema";

export default function EditAd() {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();

  const [openDropdown, setOpenDropdown] = useState(false);
  const [areaInput, setAreaInput] = useState("");
  const [debouncedAreaInput, setDebouncedAreaInput] = useState(areaInput);
  const [isEditing, setIsEditing] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [selected, setSelected] = useState({ mainText: "", secondaryText: "" });

  const updateAd = useUpdateAd();
  const deleteAd = useDeleteAd();
  const { data, isLoading } = useQuery(useAdByIdQuery(id));
  const ad = data?.data;

  const {
    control,
    register,
    handleSubmit,
    reset,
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

  useEffect(() => {
    if (ad) {
      reset({
        title: ad.title || "",
        type: ad.type || "",
        price: ad.price || "",
        description: ad.description || "",
        bedrooms: ad.bedrooms || "",
        bathrooms: ad.bathrooms || "",
        levels: ad.levels || "",
        areaPlaceId: ad.areaPlaceId || "",
      });
      setAreaInput(ad.areaName || "");
      setDebouncedAreaInput(ad.areaName || "");
      setSelected({
        mainText: ad.mainText || "",
        secondaryText: ad.secondaryText || "",
      });
    }
  }, [ad, reset]);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedAreaInput(areaInput), 500);
    return () => clearTimeout(handler);
  }, [areaInput]);

  const { data: suggestions = [], isFetching } =
    useAutocomplete(debouncedAreaInput);

  const onSubmit = (data) => {
    const payload = {
      id,
      title: data.title,
      type: data.type,
      price: data.price ? Number(data.price) : null,
      description: data.description || "",
      bedrooms: data.bedrooms ? Number(data.bedrooms) : null,
      bathrooms: data.bathrooms ? Number(data.bathrooms) : null,
      levels: data.levels ? Number(data.levels) : null,
      areaPlaceId: data.areaPlaceId,
      areaName: areaInput,
      mainText: selected.mainText,
      secondaryText: selected.secondaryText,
    };

    updateAd.mutate(payload, {
      onSuccess: () => navigate("/"),
      onError: (error) => console.error(error),
    });
  };

  const handleDeleteConfirm = () => {
    deleteAd.mutate(id, {
      onSuccess: () => navigate("/"),
      onError: (error) => console.error(error),
    });
  };

  if (isLoading) {
    return (
      <Box
        sx={{ display: "flex", justifyContent: "center", mt: theme.spacing(5) }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Box
        sx={{
          maxHeight: "700px",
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
                Edit Property
              </Typography>

              <Box sx={{ display: "flex", gap: theme.spacing(2) }}>
                <TextField
                  label="Title"
                  {...register("title")}
                  error={!!errors.title}
                  helperText={errors.title?.message}
                  fullWidth
                  disabled={!isEditing}
                />
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      select
                      label="Type"
                      {...field}
                      error={!!errors.type}
                      helperText={errors.type?.message}
                      fullWidth
                      disabled={!isEditing}
                    >
                      <MenuItem value="house">House</MenuItem>
                      <MenuItem value="rent">Rent</MenuItem>
                      <MenuItem value="buy">Buy</MenuItem>
                      <MenuItem value="exchange">Exchange</MenuItem>
                      <MenuItem value="donation">Donation</MenuItem>
                    </TextField>
                  )}
                />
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
                        if (isEditing)
                          setOpenDropdown(e.target.value.length >= 3);
                      }}
                      onFocus={() => {
                        if (isEditing && areaInput.length >= 3)
                          setOpenDropdown(true);
                      }}
                      onBlur={() =>
                        setTimeout(() => setOpenDropdown(false), 150)
                      }
                      fullWidth
                      error={!!errors.areaPlaceId}
                      helperText={errors.areaPlaceId?.message}
                      required
                      disabled={!isEditing}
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
                                  setSelected({
                                    mainText: item.mainText,
                                    secondaryText: item.secondaryText,
                                  });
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
                  disabled={!isEditing}
                />
                <TextField
                  label="Bedrooms"
                  type="number"
                  {...register("bedrooms")}
                  error={!!errors.bedrooms}
                  helperText={errors.bedrooms?.message}
                  fullWidth
                  disabled={!isEditing}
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
                  disabled={!isEditing}
                />
                <TextField
                  label="Levels"
                  type="number"
                  {...register("levels")}
                  error={!!errors.levels}
                  helperText={errors.levels?.message}
                  fullWidth
                  disabled={!isEditing}
                />
              </Box>

              <TextField
                label="Extra description"
                {...register("description")}
                multiline
                rows={4}
                fullWidth
                disabled={!isEditing}
              />

              {updateAd.isError && (
                <Typography color="error">Failed to update ad</Typography>
              )}

              <Box
                sx={{
                  display: "flex",
                  gap: theme.spacing(2),
                  justifyContent: "flex-end",
                }}
              >
                {!isEditing && (
                  <CustomButton
                    text="Edit"
                    variant="contained"
                    onClick={() => setIsEditing(true)}
                  />
                )}
                {isEditing && (
                  <>
                    <CustomButton
                      text="Submit"
                      variant="contained"
                      onClick={handleSubmit(onSubmit)}
                      sx={{ opacity: isSubmitting ? 0.7 : 1 }}
                    />
                    <CustomButton
                      text="Cancel"
                      variant="outlined"
                      onClick={() => navigate("/")}
                    />
                    <CustomButton
                      text="Delete"
                      variant="contained"
                      color="error"
                      onClick={() => setDeleteConfirmOpen(true)}
                      sx={{ opacity: deleteAd.isLoading ? 0.7 : 1 }}
                    />
                  </>
                )}
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>

      <ConfirmModal
        open={deleteConfirmOpen}
        title="Delete Ad"
        message="Are you sure you want to permanently delete this ad? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onClose={() => setDeleteConfirmOpen(false)}
        confirmColor="error"
      />
    </>
  );
}
