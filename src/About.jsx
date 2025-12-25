import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        About Page
      </h1>

      <p className="text-gray-600 mb-6">
        Welcome to About Component
      </p>

      <button
        onClick={() => navigate("/")}
        className="px-5 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-900 transition"
      >
        Back to Home
      </button>
    </div>
  );
}

export default About;
