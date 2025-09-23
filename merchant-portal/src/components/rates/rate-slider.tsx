import { Slider } from '@/components/ui/slider';

export default function RateSlider({
	label,
	value,
	onChange,
	isDisabled,
}: {
	label: string;
	value: number;
	onChange?: (value: number) => void;
	isDisabled: boolean;
}) {
	return (
		<div className='flex flex-col space-y-2'>
			<span className='text-sm font-medium'>{label}</span>
			<div className='flex w-full flex-row items-center justify-between space-x-4'>
				<Slider
					value={[value]}
					onValueChange={(val) => onChange?.(val[0])}
					min={5}
					max={50}
					disabled={isDisabled}
				/>
				<span className='text-sm font-medium'>{value}%</span>
			</div>
		</div>
	);
}
