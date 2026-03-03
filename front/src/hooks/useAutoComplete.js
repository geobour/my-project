import { useQuery } from "@tanstack/react-query";
import { getAutocomplete } from "../api/autocomplete";

export const useAutocomplete = (input) => {
  return useQuery({
    queryKey: ["autocomplete", input],
    queryFn: () => getAutocomplete(input || ""),
    enabled: input?.length >= 3,
    staleTime: 60 * 1000,
    keepPreviousData: true,
  });
};
