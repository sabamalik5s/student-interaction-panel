function ThemeSwitcher({ darkMode, setDarkMode }) {
  return (
    <div className="card">
      <h2>Theme Switcher</h2>
      <button onClick={() => setDarkMode(!darkMode)}>
        Switch to {darkMode ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}

export default ThemeSwitcher;