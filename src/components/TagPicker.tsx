interface TagPickerProps {
  onSelect: (tag: string) => void;
}

export const TagPicker = ({ onSelect }: TagPickerProps) => {
  return (
    <>
      <button onClick={() => onSelect("bug")}>bug</button>
      <button onClick={() => onSelect("feature")}>feature</button>
      <button onClick={() => onSelect("docs")}>docs</button>
    </>
  );
};
