import { api } from "./client";

export const createAdApi = async (payload) => {
  const { data } = await api.post("/api/ads", payload);
  return data;
};

export const fetchAdsApi = async () => {
  const { data } = await api.get("/api/ads");
  return data;
};

export const updateAdApi = async (payload) => {
  const { id, ...rest } = payload;
  const { data } = await api.put(`/api/ads/${id}`, rest);
  return data;
};

export const fetchAdByIdApi = async (id) => {
  const { data } = await api.get(`/api/ads/${id}`);
  return data;
};

export const deleteAdApi = async (id) => {
  const { data } = await api.delete(`/api/ads/${id}`);
  return data;
};
