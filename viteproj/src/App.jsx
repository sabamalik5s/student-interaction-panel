import { useState, useEffect } from "react";
import LoginStatus from "./components/LoginStatus";
import Counter from "./components/Counter";
import ThemeSwitcher from "./components/ThemeSwitcher";
import Feedback from "./components/Feedback";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    console.log("Component Loaded");
  }, []);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="container">
        <h1 className="title">Student Interaction Panel</h1>

        <ThemeSwitcher darkMode={darkMode} setDarkMode={setDarkMode} />
        <LoginStatus />
        <Counter />
        <Feedback />
      </div>
    </div>
  );
}

export default App;