interface BadgeProps {
  text: string;
  variant?: "success" | "warning" | "neutral";
}

export const Badge = ({ text, variant = "neutral" }: BadgeProps) => {
  const colors = {
    success: "lightgreen",
    warning: "gold",
    neutral: "lightgray",
  };

  return (
    <div style={{ padding: "4px 8px" }}>
      <span style={{ backgroundColor: colors[variant] }}>{text}</span>
    </div>
  );
};
