interface VolumeButtonsProps {
	onStep: (delta: number) => void;
	onSetPreset: (level: number) => void;
}

export const VolumeButtons = ({ onStep, onSetPreset}: VolumeButtonsProps) => {
	return (
		<>
			<button onClick={() => onStep(-10)}>-10</button>
			<button onClick={() => onStep(10)}>+10</button>
			<button onClick={() => onSetPreset(25)}>25</button>
			<button onClick={() => onSetPreset(50)}>50</button>
			<button onClick={() => onSetPreset(100)}>100</button>
		</>
	)
}