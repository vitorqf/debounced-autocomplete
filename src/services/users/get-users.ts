import { useQuery } from "@tanstack/react-query";
import type { ListUsers } from "../../@types/users/list";
import { api } from "../../libs/axios";

interface Props {
  search: string;
  enabled?: boolean;
}

export const useGetUsers = ({ search, enabled }: Props) => {
  return useQuery({
    queryKey: ["users", search],
    queryFn: ({ signal }) =>
      api.get<ListUsers>(`/search/users?per_page=5&page=1&q=${search}`, {
        signal,
      }),
    staleTime: 10000,
    _optimisticResults: "optimistic",
    enabled: enabled,
  });
};
