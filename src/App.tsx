import { MuteControls } from "./components/MuteControls";
import { useState } from "react";
import { VolumeButtons } from "./components/VolumeButtons";

function App() {
  const [count, setCount] = useState(50);

  const changeCount = (delta: number) => {
    if (delta + count >= 100) {
      setCount(100);
    } else if (delta + count <= 0) {
      setCount(0);
    } else {
      setCount(delta + count);
    }
  };

  const onMute = () => {
    setCount(0);
  };

  const onReset = () => {
    setCount(50);
  };

  return (
    <div>
      <input type="number" value={count} readOnly />
      <MuteControls onMute={onMute} onReset={onReset} />
      <VolumeButtons onStep={changeCount} onSetPreset={setCount} />
    </div>
  );
}

export default App;
