interface MuteControlsProps {
  onMute: () => void;
  onReset: () => void;
}

export const MuteControls = ({ onMute, onReset }: MuteControlsProps) => {
  return (
    <>
			
      <button onClick={onMute}>Mute</button>
      <button onClick={onReset}>Reset</button>
    </>
  );
};
