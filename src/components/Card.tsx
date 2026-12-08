interface CardProps {
  title: string;
  children: React.ReactNode;
}

export const Card = ({ title, children }: CardProps) => {
  return (
		<div style={{ border: "1px solid #ddd" }}>
			<h3>{title}</h3>
			{children}
		</div>
	);
};
