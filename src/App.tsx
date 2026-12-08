import { useState } from "react";
import "./App.css";
import { ControlButton } from "./components/ControlButton";

function App() {
  const [count, setCount] = useState(1);

  return (
    <div>
      <ControlButton
        text="Громче"
        changeCount={() => setCount(count + 1)}
        isDisabled={count === 10}
      />
      <span style={{ margin: "0 12px", fontWeight: "bold" }}>{count}</span>
      <ControlButton
        text="Тише"
        changeCount={() => setCount(count - 1)}
        isDisabled={count === 0}
      />
    </div>
  );
}

export default App;
