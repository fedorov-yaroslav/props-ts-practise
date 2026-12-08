import "./App.css";
import { useState } from "react";
import { ToggleButton } from "./components/ToggleButton";

function App() {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  return (
    <div
      style={{
        background: isDarkTheme ? "#222" : "#fff",
        color: isDarkTheme ? "white" : "black",
      }}
    >
      <h1>Текущая тема: {isDarkTheme ? "Темная" : "Светлая"}</h1>
      <ToggleButton
        text={isDarkTheme ? "Включить светлую" : "Включить темную"}
        onToggle={() => setIsDarkTheme(!isDarkTheme)}
      />
      <input
        type={isPasswordVisible ? "text" : "password"}
        value="qwerty12345678"
      />
      <ToggleButton
        text={isPasswordVisible ? "Скрыть пароль" : "Показать пароль"}
        onToggle={() => setIsPasswordVisible(!isPasswordVisible)}
      />
    </div>
  );
}

export default App;
