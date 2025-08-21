import Image from 'next/image';

export default function Logo() {
	return (
		<div className='flex flex-1 items-center gap-2'>
			<Image
				src='/icons/eggor-logo.png'
				alt='Logo'
				width={48}
				height={48}
			/>
			{/* <span className="text-2xl font-bold md:flex hidden">Eggor</span> */}
		</div>
	);
}
