interface ToggleButton {
  text: string;
  onToggle: () => void;
}

export const ToggleButton = ({ text, onToggle }: ToggleButton) => {
  return <button onClick={onToggle}>{text}</button>;
};
