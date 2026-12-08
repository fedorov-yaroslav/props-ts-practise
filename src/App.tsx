import "./App.css";
import { useState } from "react";
import { ThemeToggle } from "./components/ThemeToggle";

function App() {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  return (
    <div
      style={{
        background: isDarkTheme ? "#222" : "#fff",
        color: isDarkTheme ? "white" : "black",
      }}
    >
      <h1>Текущая тема: {isDarkTheme ? "Темная" : "Светлая"}</h1>
      <ThemeToggle
        text={isDarkTheme ? "Включить светлую" : "Включить темную"}
        onToggle={() => setIsDarkTheme(!isDarkTheme)}
      />
    </div>
  );
}

export default App;
