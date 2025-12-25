import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="">
      <nav className="bg-white shadow-md">
        <div className="max-w-5xl mx-auto px-6 py-4 flex gap-6 justify-center items-center">
          <Link
            to="/"
            className="font-semibold text-gray-700 hover:text-blue-600 transition"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="font-semibold text-gray-700 hover:text-blue-600 transition"
          >
            About
          </Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
