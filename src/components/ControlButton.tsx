interface ControlButtonProps {
	text: string;
	changeCount: () => void;
	isDisabled: boolean; 
}

export const ControlButton = ({text, changeCount, isDisabled}: ControlButtonProps) => {
	return (
		<>
			<button disabled={isDisabled} onClick={changeCount}>{text}</button>

		</>
	)
}