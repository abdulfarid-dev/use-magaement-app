import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link
          to="/"
          className="text-xl font-bold text-gray-900"
        >
          User Management
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-sm font-medium text-gray-600 hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            to="/users"
            className="text-sm font-medium text-gray-600 hover:text-blue-600"
          >
            Users
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;