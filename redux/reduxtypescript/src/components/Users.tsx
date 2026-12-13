// src/components/Users.tsx
import { Link } from "react-router-dom";
import { useGetUserAllUsersQuery } from "../app/createApiDummy";
import { User } from "../app/createApiDummy";

function CardComponent({ name }: { name: string }) {
  return (
    <div className="p-4 bg-slate-500 rounded shadow hover:shadow-md transition">
      <p className="text-lg font-semibold text-gray-800">{name}</p>
    </div>
  );
}

export default function Users() {
  const { data: UserList, isError, isLoading, refetch } = useGetUserAllUsersQuery(undefined, {
    pollingInterval: 10000,
    refetchOnMountOrArgChange: true,
    skip: false,
  });

    const handleRefetch = async () => {
        console.log("refresh")
        await refetch()
    }

  if (isLoading) return <div>Loading...</div>;
  if (isError || !UserList) return <div>Error loading users</div>;

  return (
    <div className="w-full min-h-screen bg-slate-300 p-4">
        <button onClick={() => handleRefetch()}>Refetch</button>

      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {UserList.users.map((user: User) => (
          <Link key={user.id} to={`${user.id}`}>
            <CardComponent name={`${user.firstName} ${user.lastName}`} />
          </Link>
        ))}
      </ul>
    </div>
  );
}
