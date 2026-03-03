import {
  createAdApi,
  fetchAdByIdApi,
  fetchAdsApi,
  updateAdApi,
  deleteAdApi, 
} from "../api/ads";

export const adsListQuery = {
  queryKey: ["ads"],
  queryFn: fetchAdsApi,
};

export const createAdMutation = {
  mutationFn: createAdApi,
};

export const updateAdMutation = {
  mutationFn: updateAdApi,
};

export const adByIdQuery = (id) => ({
  queryKey: ["ad", id],
  queryFn: () => fetchAdByIdApi(id),
  enabled: !!id,
});


export const deleteAdMutation = {
  mutationFn: deleteAdApi,
};