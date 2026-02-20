import type { InstagramPreviewProps } from "./types";
import { SAMPLE_REELS, shuffleArray, type SampleReel } from "./sampleData";
import type { JSX } from "react";

/* ------------------------------------------------------------------ */
/*  Grid cell — colored block (for posts) or gradient (for reels)      */
/* ------------------------------------------------------------------ */
function GridCell({
	color,
	isReel,
	reel,
}: {
	color?: string;
	isReel?: boolean;
	reel?: SampleReel;
}) {
	if (isReel && reel) {
		return (
			<div
				className="relative aspect-square cursor-pointer group overflow-hidden"
				style={{
					background: `linear-gradient(135deg, ${reel.gradientFrom}, ${reel.gradientTo})`,
				}}
			>
				{/* Reel icon */}
				<div className="absolute top-1.5 right-1.5">
					<svg
						className="w-4 h-4 text-white drop-shadow"
						fill="currentColor"
						viewBox="0 0 24 24"
					>
						<path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
					</svg>
				</div>
				{/* Views on hover */}
				<div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
					<div className="flex items-center gap-1 text-white text-sm font-semibold">
						<svg
							className="w-4 h-4"
							fill="currentColor"
							viewBox="0 0 24 24"
						>
							<path d="M8 5v14l11-7z" />
						</svg>
						{reel.views}
					</div>
				</div>
			</div>
		);
	}

	return (
		<div
			className="aspect-square cursor-pointer group relative overflow-hidden"
			style={{ backgroundColor: color || "#888" }}
		>
			{/* Hover overlay with fake engagement */}
			<div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100">
				<div className="flex items-center gap-1 text-white text-sm font-semibold">
					<svg
						className="w-4 h-4"
						fill="currentColor"
						viewBox="0 0 24 24"
					>
						<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
					</svg>
					2.4K
				</div>
				<div className="flex items-center gap-1 text-white text-sm font-semibold">
					<svg
						className="w-4 h-4"
						fill="currentColor"
						viewBox="0 0 24 24"
					>
						<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />
					</svg>
					48
				</div>
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  User's grid cell                                                   */
/* ------------------------------------------------------------------ */
function UserGridCell({ post }: { post: InstagramPreviewProps["post"] }) {
	return (
		<div className="relative aspect-square cursor-pointer ring-2 ring-blue-500 ring-offset-1 ring-offset-black overflow-hidden">
			{post.imageUrl ? (
				<img
					src={post.imageUrl}
					alt=""
					className="w-full h-full object-cover"
				/>
			) : (
				<div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
					<svg
						className="w-8 h-8 text-white/50"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						strokeWidth={1}
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
						/>
					</svg>
				</div>
			)}
			{/* Hover overlay */}
			<div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
				<span className="text-white text-sm font-semibold">
					Your post
				</span>
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Main export — Search / Explore Preview                             */
/* ------------------------------------------------------------------ */
export function SearchPreview({
	post,
	darkMode,
	device,
	shuffleKey,
	colorTheme,
}: InstagramPreviewProps) {
	const dark = darkMode;
	const isMobile = device === "mobile";

	const shuffledReels = shuffleArray(SAMPLE_REELS, shuffleKey + 7);
	const shuffledColors = shuffleArray(colorTheme.colors, shuffleKey + 3);

	// Determine user position in grid
	let seed = shuffleKey;
	seed = (seed * 16807 + 11) % 2147483647;

	// Build grid cells: mix of color posts and reel thumbnails
	// Instagram Explore uses a pattern of 3-col grids with occasional larger items
	const totalCells = isMobile ? 18 : 24;
	const userSlot = seed % totalCells;

	const cells: JSX.Element[] = [];
	let colorIdx = 0;
	let reelIdx = 0;

	for (let i = 0; i < totalCells; i++) {
		if (i === userSlot) {
			cells.push(<UserGridCell key="user" post={post} />);
			continue;
		}
		// Every 5th cell is a reel
		if (i % 5 === 3 && reelIdx < shuffledReels.length) {
			cells.push(
				<GridCell
					key={`r-${i}`}
					isReel
					reel={shuffledReels[reelIdx]}
				/>,
			);
			reelIdx++;
		} else {
			cells.push(
				<GridCell
					key={`c-${i}`}
					color={shuffledColors[colorIdx % shuffledColors.length]}
				/>,
			);
			colorIdx++;
		}
	}

	const bgColor = dark ? "bg-black" : "bg-white";
	const textPrimary = dark ? "text-white" : "text-[#262626]";
	const border = dark ? "border-[#262626]" : "border-[#dbdbdb]";

	if (isMobile) {
		return (
			<div className={`${bgColor} min-h-[600px]`}>
				{/* Search bar */}
				<div className={`px-3 py-2 border-b ${border}`}>
					<div
						className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
							dark
								? "bg-[#262626] text-[#8e8e8e]"
								: "bg-[#efefef] text-[#8e8e8e]"
						}`}
					>
						<svg
							className="w-4 h-4"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
							strokeWidth={2}
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
							/>
						</svg>
						Search
					</div>
				</div>

				{/* Category pills */}
				<div
					className={`px-3 py-2 flex gap-2 overflow-x-auto border-b ${border}`}
				>
					{[
						"For You",
						"Travel",
						"Food",
						"Art",
						"Fashion",
						"Music",
					].map((cat, i) => (
						<span
							key={cat}
							className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold ${
								i === 0
									? dark
										? "bg-white text-black"
										: "bg-[#262626] text-white"
									: dark
										? "bg-[#262626] text-white"
										: "bg-[#efefef] text-[#262626]"
							}`}
						>
							{cat}
						</span>
					))}
				</div>

				{/* Explore grid */}
				<div className="grid grid-cols-3 gap-0.5 p-0.5">{cells}</div>

				{/* Bottom nav */}
				<div
					className={`sticky bottom-0 flex items-center justify-around py-2 border-t ${border} ${bgColor}`}
				>
					{[false, true, false, false, false].map((active, i) => (
						<div
							key={i}
							className={`w-7 h-7 rounded ${
								active
									? dark
										? "bg-white"
										: "bg-[#262626]"
									: dark
										? "bg-[#333]"
										: "bg-[#e0e0e0]"
							}`}
						/>
					))}
				</div>
			</div>
		);
	}

	// Desktop explore
	return (
		<div className={`${bgColor} min-h-[600px]`}>
			{/* Top nav */}
			<div className={`border-b ${border} px-5`}>
				<div className="max-w-[935px] mx-auto flex items-center justify-between py-2.5">
					<svg
						className={`h-[29px] ${textPrimary}`}
						viewBox="0 0 103 29"
						fill="currentColor"
					>
						<text
							x="0"
							y="24"
							fontSize="22"
							fontWeight="500"
							fontFamily="-apple-system, 'Segoe UI', sans-serif"
							fontStyle="italic"
						>
							Instagram
						</text>
					</svg>
					<div
						className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm w-64 ${
							dark
								? "bg-[#262626] text-[#8e8e8e]"
								: "bg-[#efefef] text-[#8e8e8e]"
						}`}
					>
						<svg
							className="w-4 h-4"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
							strokeWidth={2}
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
							/>
						</svg>
						Search
					</div>
					<div className="flex items-center gap-5">
						{[1, 2, 3, 4, 5].map((i) => (
							<div
								key={i}
								className={`w-6 h-6 rounded ${dark ? "bg-[#333]" : "bg-[#e0e0e0]"}`}
							/>
						))}
					</div>
				</div>
			</div>

			{/* Explore grid */}
			<div className="max-w-[935px] mx-auto py-4 px-4">
				<div className="grid grid-cols-3 gap-1">{cells}</div>
			</div>
		</div>
	);
}
