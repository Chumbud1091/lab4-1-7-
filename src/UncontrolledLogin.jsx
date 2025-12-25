import { useRef } from "react";

function UncontrolledLogin() {
  const usernameRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Username: " + usernameRef.current.value);
  };

  return (
    <div className="flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="
          bg-white
          w-80
          p-6
          rounded-xl
          shadow-lg
          space-y-4
        "
      >
        <h2 className="text-xl font-semibold text-center text-gray-800">
          Login
        </h2>

        <input
          type="text"
          placeholder="Enter username"
          ref={usernameRef}
          className="
            w-full
            px-4 py-2
            border border-gray-300
            rounded-lg
            focus:outline-none
            focus:ring-2
            focus:ring-cyan-400
            focus:border-transparent
          "
        />

        <button
          type="submit"
          className="
            w-full
            py-2
            bg-cyan-500
            text-white
            font-semibold
            rounded-lg
            hover:bg-cyan-600
            active:scale-95
            transition
          "
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default UncontrolledLogin;
