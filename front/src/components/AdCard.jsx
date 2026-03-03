import React, { useState } from "react";
import { Card, CardContent, Typography, Box, Tooltip } from "@mui/material";
import FALLBACK_IMAGE from "../assets/images/image";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../utils/formatPrice";

export default function AdCard({ ad }) {
  const navigate = useNavigate();
  const [preview, setPreview] = useState(ad.image || FALLBACK_IMAGE);

  const handleClick = () => {
    navigate(`/edit/${ad.id}`);
  };

  return (
    <Card
      onClick={handleClick}
      sx={{
        borderRadius: 2,
        boxShadow: 2,
        transition: "0.3s",
        cursor: "pointer",
        width: 300,
        "&:hover": {
          boxShadow: 6,
          transform: "translateY(-4px)",
        },
      }}
    >
      <Box
        sx={{
          height: 120,
          width: "100%",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <Box
          component="img"
          src={preview}
          alt={ad.title || "House"}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "0.4s",
            "&:hover": { transform: "scale(1.05)" },
          }}
        />
      </Box>

      <CardContent sx={{ pt: 1, px: 1 }}>
        <Typography variant="subtitle2" fontWeight="bold">
          {ad.title || ad.name}
        </Typography>

        <Typography
          variant="body1"
          sx={{ fontWeight: "bold", color: "success.main", mt: 0.5 }}
        >
          € {formatPrice(ad.price)}
        </Typography>

        {/* {ad.description && (
          <Tooltip title={ad.description} arrow placement="top">
            <Typography
              variant="body2"
              sx={{
                mt: 0.5,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: "100%",
              }}
            >
              {ad.description.slice(0, 35)}
              {ad.description.length > 35 ? "..." : ""}
            </Typography>
          </Tooltip>
        )} */}

        <Box
          sx={{
            display: "flex",
            gap: 0.5,
            mt: 1,
            flexWrap: "wrap",
            fontSize: "0.75rem",
            color: "text.secondary",
          }}
        >
          {ad.levels != null && <span>🏠 {ad.levels}</span>}
          {ad.bedrooms != null && <span>🛏 {ad.bedrooms}</span>}
          {ad.bathrooms != null && <span>🛁 {ad.bathrooms}</span>}
        </Box>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 0.5 }}
        >
          <span>
            {ad.mainText} {ad.secondaryText ? `(${ad.secondaryText})` : ""}
          </span>
        </Typography>
      </CardContent>
    </Card>
  );
}
