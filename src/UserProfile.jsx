import { useParams } from "react-router-dom";

function UserProfile() {
  const { userId } = useParams();

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        User Profile
      </h1>

      <p className="text-gray-600 mb-6">
        Viewing profile information for:
      </p>

      <div className="inline-block px-6 py-3 rounded-lg bg-indigo-100 text-indigo-700 font-semibold text-lg">
        User ID: {userId}
      </div>
    </div>
  );
}

export default UserProfile;
