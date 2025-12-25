import React from "react";

const ControlledSignup = () => {
  const [formData, setFormData] = React.useState({
    email: "",
    password: "",
    confirmPassword: "",
    newsletter: false
  });

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="
          w-full max-w-sm
          bg-white
          p-6
          rounded-xl
          shadow-lg
          space-y-4
        "
      >
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Sign Up
        </h2>

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email address"
          value={formData.email}
          onChange={handleChange}
          className="
            w-full px-4 py-2
            border border-gray-300
            rounded-lg
            focus:outline-none
            focus:ring-2 focus:ring-cyan-400
          "
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="
            w-full px-4 py-2
            border border-gray-300
            rounded-lg
            focus:outline-none
            focus:ring-2 focus:ring-cyan-400
          "
        />

        {/* Confirm Password */}
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm password"
          value={formData.confirmPassword}
          onChange={handleChange}
          className="
            w-full px-4 py-2
            border border-gray-300
            rounded-lg
            focus:outline-none
            focus:ring-2 focus:ring-cyan-400
          "
        />

        {/* Newsletter */}
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            name="newsletter"
            checked={formData.newsletter}
            onChange={handleChange}
            className="accent-cyan-500"
          />
          Subscribe to newsletter
        </label>

        {/* Submit */}
        <button
          type="submit"
          className="
            w-full py-2
            bg-cyan-500
            text-white font-semibold
            rounded-lg
            hover:bg-cyan-600
            active:scale-95
            transition
          "
        >
          Create Account
        </button>
      </form>
    </div>
  );
};

export default ControlledSignup;
