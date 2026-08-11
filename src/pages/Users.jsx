import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  deleteUser,
  getUsers,
} from "../services/userApi";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // Fetch users when page loads
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getUsers();

        setUsers(data);
      } catch (error) {
        setError("Unable to load users. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Delete user
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(id);
      setError("");

      await deleteUser(id);

      // Remove user from UI immediately
      setUsers((previousUsers) =>
        previousUsers.filter((user) => user.id !== id)
      );
    } catch (error) {
      setError("Unable to delete user. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  // Loading state
  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 px-5 py-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <div className="h-8 w-32 animate-pulse rounded bg-gray-200" />

            <div className="mt-3 h-4 w-64 animate-pulse rounded bg-gray-200" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="h-12 w-12 animate-pulse rounded-full bg-gray-200" />

                <div className="mt-5 h-5 w-40 animate-pulse rounded bg-gray-200" />

                <div className="mt-3 h-4 w-full animate-pulse rounded bg-gray-200" />

                <div className="mt-2 h-4 w-3/4 animate-pulse rounded bg-gray-200" />

                <div className="mt-6 h-9 w-full animate-pulse rounded bg-gray-200" />
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  // Error state
  if (error && users.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-5">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <h2 className="text-lg font-semibold text-red-700">
            Something went wrong
          </h2>

          <p className="mt-2 text-sm text-red-600">
            {error}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Users
            </h1>

            <p className="mt-1 text-gray-500">
              Manage all users from here.
            </p>
          </div>

          <Link
            to="/users/add"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            + Add User
          </Link>
        </div>

        {/* Delete / API error */}
        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Empty state */}
        {users.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
            <h2 className="text-lg font-semibold text-gray-900">
              No users found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Add a new user to get started.
            </p>

            <Link
              to="/users/add"
              className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Add User
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {users.map((user) => (
              <div
                key={user.id}
                className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                {/* Avatar */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-600">
                  {user.name?.charAt(0).toUpperCase()}
                </div>

                {/* User info */}
                <h2 className="mt-5 text-lg font-semibold text-gray-900">
                  {user.name}
                </h2>

                <p className="mt-2 break-words text-sm text-gray-600">
                  {user.email}
                </p>

                <p className="mt-2 text-sm text-gray-600">
                  {user.phone}
                </p>

                {user.company?.name && (
                  <p className="mt-2 text-sm text-gray-500">
                    {user.company.name}
                  </p>
                )}

                {/* Actions */}
                <div className="mt-6 grid grid-cols-3 gap-2">
                  <Link
                    to={`/users/${user.id}`}
                    className="rounded-lg bg-blue-50 px-2 py-2 text-center text-sm font-medium text-blue-600 transition hover:bg-blue-100"
                  >
                    View
                  </Link>

                  <Link
                    to={`/users/edit/${user.id}`}
                    className="rounded-lg bg-yellow-50 px-2 py-2 text-center text-sm font-medium text-yellow-700 transition hover:bg-yellow-100"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(user.id)}
                    disabled={deletingId === user.id}
                    className="rounded-lg bg-red-50 px-2 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {deletingId === user.id
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Users;