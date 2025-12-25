import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        Home Page
      </h1>

      <p className="text-gray-600 mb-6">
        Welcome to Home Component
      </p>

      <div className="flex items-center justify-center gap-4">
        <Link
          to="/about"
          className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          Go to About
        </Link>

        <Link
          to="/users/123"
          className="px-5 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
        >
          View User 123
        </Link>
      </div>
    </div>
  );
}

export default Home;
