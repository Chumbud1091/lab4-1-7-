import { useContext } from "react";
import ThemeContext from "./ThemeContext";

function ThemedButton() {
  const theme = useContext(ThemeContext);

  return (
    <button
      className={`px-6 py-3 rounded-lg font-semibold transition
        ${
          theme === "light"
            ? "bg-gray-800 text-white hover:bg-gray-900"
            : "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
        }
      `}
    >
      Button Theme: {theme}
    </button>
  );
}

export default ThemedButton;
