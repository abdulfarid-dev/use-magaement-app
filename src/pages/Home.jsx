import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="min-h-[calc(100vh-73px)] bg-gray-50">
      <div className="mx-auto flex max-w-7xl items-center px-5 py-20">
        <div className="max-w-2xl">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
            Frontend Assignment
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            User Management
            <span className="block text-blue-600">
              Application
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-8 text-gray-600">
            A simple and responsive application to create, view,
            update, and delete users using a REST API.
          </p>

          <div className="mt-8">
            <Link
              to="/users"
              className="inline-flex rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              View Users
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;