interface ThemeToggleProps {
  text: string;
  onToggle: () => void;
}

export const ThemeToggle = ({ text, onToggle }: ThemeToggleProps) => {
  return <button onClick={onToggle}>{text}</button>;
};
