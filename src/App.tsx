import { useEffect, useState, type ChangeEvent } from "react";
import { useDebounce } from "./hooks/use-debounce";
import type { User } from "./@types/users/entity";
import { useGetUsers } from "./services/users/get-users";

function App() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const debouncedValue = useDebounce(search, 300);
  const mustShowAutocomplete = debouncedSearch.length > 0;

  const usersQuery = useGetUsers({
    enabled: mustShowAutocomplete,
    search: debouncedSearch,
  });

  const users = usersQuery.data?.data.items;

  const handleSearchChange = (
    changeSearchEvent: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    const newValue = changeSearchEvent.target.value.trim();
    setSearch(newValue);
  };

  useEffect(() => {
    setDebouncedSearch(search);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValue]);

  return (
    <main className="min-h-screen bg-zinc-800 flex flex-col gap-4 items-center justify-center text-zinc-50">
      <h1 className="text-xl">Autocomplete Study Case</h1>

      <div className="flex flex-col gap-2 min-w-88">
        <p className="text-sm text-zinc-300">
          Find GitHub users with autocomplete
        </p>

        <div className="flex relative">
          <input
            placeholder="Search by username"
            className="w-full bg-zinc-800 border border-zinc-600 rounded-lg h-10 px-2"
            onChange={handleSearchChange}
            value={search}
          />

          {mustShowAutocomplete && (
            <div className="absolute top-11 rounded-lg p-2 bg-zinc-700 w-full">
              <AutoCompleteList
                users={users}
                isLoading={usersQuery.isLoading}
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

interface Props {
  users?: User[];
  isLoading?: boolean;
}

const AutoCompleteList = ({ users, isLoading }: Props) => {
  if (isLoading) return <p>Loading results...</p>;
  if (!isLoading && users?.length === 0) return <p>No results</p>;

  return (
    <>
      {users?.map((user) => (
        <p key={user.id} className="text-zinc-200">
          {user.login}
        </p>
      ))}
    </>
  );
};

export default App;
