import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Paper } from "@mui/material";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function InfoMap({ data }) {
  const defaultCenter = [37.9838, 23.7275];
  return (
    <Paper
      elevation={3}
      sx={{
        mt: 3,
        p: 2,
        borderRadius: 2,
        height: "100%",
        width: "100%",
      }}
    >
      <MapContainer
        center={defaultCenter}
        zoom={13}
        style={{ height: "100%", width: "100%", borderRadius: "12px" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        <Marker position={defaultCenter}>
          <Popup>Default Location</Popup>
        </Marker>
        {data?.map(
          (obj) =>
            obj.lat &&
            obj.lng && (
              <Marker key={obj.id} position={[obj.lat, obj.lng]}>
                <Popup>
                  <strong>{obj.name}</strong>
                  <br />
                  {obj.value}
                </Popup>
              </Marker>
            ),
        )}
      </MapContainer>
    </Paper>
  );
}
