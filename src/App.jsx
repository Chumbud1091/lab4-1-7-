import './App.css'
import ControlledSignup from './ControlledSignup'
import MouseTracker from './MouseTracker'
import PostFetcher from './PostFetcher'
import UncontrolledLogin from './UncontrolledLogin'
import { useState } from "react";
import ThemeContext from "./ThemeContext";
import Dashboard from "./Dashboard";
import Counter from './Couter'

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div>
      <ThemeContext.Provider value={theme}>
        <div
          className={`flex items-center justify-center transition-colors duration-300`}
        >
          <div
            className={`w-full max-w-lg rounded-2xl shadow-xl p-8 transition
            ${theme === "light" ? "bg-white" : "bg-gray-800"}
          `}
          >
            <h1
              className={`text-3xl font-bold text-center mb-6
              ${theme === "light" ? "text-gray-800" : "text-white"}
            `}
            >
              Theme Context Demo
            </h1>

            <div className="flex justify-center mb-8">
              <button
                onClick={toggleTheme}
                className={`px-6 py-2 rounded-lg font-semibold transition
                ${theme === "light"
                    ? "bg-gray-800 text-white hover:bg-gray-900"
                    : "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
                  }
              `}
              >
                Switch to {theme === "light" ? "Dark" : "Light"} Mode
              </button>
            </div>

            <Dashboard />
          </div>
        </div>
      </ThemeContext.Provider>
      <MouseTracker />
      <UncontrolledLogin />
      <PostFetcher />
      <ControlledSignup />
      <Counter />
    </div>
  )
}



export default App;
