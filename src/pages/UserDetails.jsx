import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getUserById } from "../services/userApi";

function UserDetails() {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getUserById(id);
        setUser(data);
      } catch (error) {
        setError("Unable to load user details.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 px-5 py-10">
        <div className="mx-auto max-w-3xl">
          <div className="animate-pulse rounded-xl border border-gray-200 bg-white p-8">
            <div className="h-16 w-16 rounded-full bg-gray-200" />

            <div className="mt-5 h-7 w-48 rounded bg-gray-200" />

            <div className="mt-3 h-4 w-64 rounded bg-gray-200" />

            <div className="mt-8 space-y-4">
              <div className="h-12 rounded bg-gray-200" />
              <div className="h-12 rounded bg-gray-200" />
              <div className="h-12 rounded bg-gray-200" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-5">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <h2 className="text-lg font-semibold text-red-700">
            Something went wrong
          </h2>

          <p className="mt-2 text-sm text-red-600">
            {error}
          </p>

          <Link
            to="/users"
            className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to Users
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-10">
      <div className="mx-auto max-w-3xl">

        {/* Back Button */}
        <Link
          to="/users"
          className="mb-6 inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to Users
        </Link>

        {/* User Card */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

          {/* Profile Header */}
          <div className="flex flex-col items-start gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
              {user.name.charAt(0)}
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {user.name}
              </h1>

              <p className="mt-1 text-gray-500">
                {user.username}
              </p>
            </div>
          </div>

          {/* Personal Information */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-gray-900">
              Contact Information
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">

              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-xs font-medium uppercase text-gray-500">
                  Email
                </p>

                <p className="mt-1 break-words text-sm font-medium text-gray-900">
                  {user.email}
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-xs font-medium uppercase text-gray-500">
                  Phone
                </p>

                <p className="mt-1 text-sm font-medium text-gray-900">
                  {user.phone}
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4 sm:col-span-2">
                <p className="text-xs font-medium uppercase text-gray-500">
                  Website
                </p>

                <p className="mt-1 text-sm font-medium text-blue-600">
                  {user.website}
                </p>
              </div>

            </div>
          </div>

          {/* Address */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-gray-900">
              Address
            </h2>

            <div className="mt-4 rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-700">
                {user.address.street}, {user.address.suite}
              </p>

              <p className="mt-1 text-sm text-gray-700">
                {user.address.city}, {user.address.zipcode}
              </p>
            </div>
          </div>

          {/* Company */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-gray-900">
              Company
            </h2>

            <div className="mt-4 rounded-lg bg-gray-50 p-4">
              <p className="text-sm font-semibold text-gray-900">
                {user.company.name}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                {user.company.catchPhrase}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                {user.company.bs}
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

export default UserDetails;