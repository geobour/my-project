import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  adsListQuery,
  createAdMutation,
  updateAdMutation,
} from "../queries/ads";
import { fetchAdByIdApi, deleteAdApi } from "../api/ads";

export const useAds = () =>
  useQuery({
    ...adsListQuery,
    select: (response) => response.data || [],
  });

export const useCreateAd = () => {
  const queryClient = useQueryClient();
  return useMutation({
    ...createAdMutation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ads"] });
    },
  });
};

export const useUpdateAd = () => {
  const queryClient = useQueryClient();
  return useMutation({
    ...updateAdMutation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ads"] });
    },
  });
};

export const useAdByIdQuery = (id) => ({
  queryKey: ["ad", id],
  queryFn: () => fetchAdByIdApi(id),
  enabled: !!id,
});

export const useDeleteAd = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteAdApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ads"] });
    },
  });
};
