import { getAutocomplete } from "../api/autocomplete";

export const autocompleteQuery = (input) => ({
  queryKey: ["autocomplete", input],
  queryFn: () => getAutocomplete(input),
  enabled: !!input && input.length >= 3,
  staleTime: 60 * 1000,
  cacheTime: 5 * 60 * 1000,
});
