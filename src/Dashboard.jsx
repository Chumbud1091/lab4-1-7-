import Toolbar from "./Toolbar";
import { useContext } from "react";
import ThemeContext from "./ThemeContext";

function Dashboard() {
  const theme = useContext(ThemeContext);

  return (
    <div
      className={`rounded-xl p-6 transition
        ${theme === "light" ? "bg-gray-50" : "bg-gray-700"}
      `}
    >
      <h2
        className={`text-xl font-semibold mb-4
          ${theme === "light" ? "text-gray-800" : "text-white"}
        `}
      >
        Dashboard
      </h2>

      <Toolbar />
    </div>
  );
}

export default Dashboard;
