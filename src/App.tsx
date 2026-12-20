import { MuteControls } from "./components/MuteControls";
import { useState } from "react";
import { VolumeButtons } from "./components/VolumeButtons";
import { TagPicker } from './components/TagPicker';

function App() {
  const [count, setCount] = useState(50);
  const [selectedTag, setSelectedTag] = useState('bug');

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

  const handleSelectedTag = (tag: string) => {
    setSelectedTag(tag);
  }

  return (
    <div>
      <input type="number" value={count} readOnly />
      <MuteControls onMute={onMute} onReset={onReset} />
      <VolumeButtons onStep={changeCount} onSetPreset={setCount} />
      <p>Ваш тег: {selectedTag}</p>
      <TagPicker onSelect={handleSelectedTag}/>
    </div>
  );
}

export default App;
