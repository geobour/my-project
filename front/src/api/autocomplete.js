import { api } from "./client";

export const getAutocomplete = async (input) => {
  if (!input || input.length < 3) return [];

  const { data } = await api.get("/api/autocomplete", {
    params: { input },
  });

  return data.data;
};
