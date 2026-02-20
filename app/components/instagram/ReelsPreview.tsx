import type { InstagramPreviewProps } from "./types";
import {
	SAMPLE_REELS,
	shuffleArray,
	formatCount,
	type SampleReel,
} from "./sampleData";
import type { JSX } from "react";

/* ------------------------------------------------------------------ */
/*  Single reel card (grid thumbnail)                                  */
/* ------------------------------------------------------------------ */
function ReelThumb({ reel, aspect }: { reel: SampleReel; aspect: string }) {
	return (
		<div
			className={`relative ${aspect} rounded-sm overflow-hidden cursor-pointer group`}
			style={{
				background: `linear-gradient(135deg, ${reel.gradientFrom}, ${reel.gradientTo})`,
			}}
		>
			{/* Play / views overlay */}
			<div className="absolute inset-0 flex items-end p-2">
				<div className="flex items-center gap-1 text-white text-xs font-semibold drop-shadow-lg">
					<svg
						className="w-3.5 h-3.5"
						fill="currentColor"
						viewBox="0 0 24 24"
					>
						<path d="M8 5v14l11-7z" />
					</svg>
					{reel.views}
				</div>
			</div>
			{/* Hover overlay */}
			<div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  User's reel card                                                   */
/* ------------------------------------------------------------------ */
function UserReelThumb({
	post,
	aspect,
}: {
	post: InstagramPreviewProps["post"];
	aspect: string;
}) {
	return (
		<div
			className={`relative ${aspect} rounded-sm overflow-hidden cursor-pointer ring-2 ring-blue-500 ring-offset-1 ring-offset-black`}
		>
			{post.reelThumbnailUrl || post.imageUrl ? (
				<img
					src={post.reelThumbnailUrl || post.imageUrl}
					alt=""
					className="w-full h-full object-cover"
				/>
			) : (
				<div className="w-full h-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center">
					<svg
						className="w-10 h-10 text-white/60"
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
			{/* Duration badge */}
			{post.reelDuration && (
				<div className="absolute top-1.5 right-1.5 bg-black/70 text-white text-[10px] font-medium px-1.5 py-0.5 rounded">
					{post.reelDuration}
				</div>
			)}
			{/* Views overlay */}
			<div className="absolute inset-0 flex items-end p-2">
				<div className="flex items-center gap-1 text-white text-xs font-semibold drop-shadow-lg">
					<svg
						className="w-3.5 h-3.5"
						fill="currentColor"
						viewBox="0 0 24 24"
					>
						<path d="M8 5v14l11-7z" />
					</svg>
					0
				</div>
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Full-screen reel card (mobile swipe view)                          */
/* ------------------------------------------------------------------ */
function FullScreenReel({ reel, dark }: { reel: SampleReel; dark: boolean }) {
	return (
		<div
			className="relative w-full rounded-lg overflow-hidden"
			style={{
				aspectRatio: "9/16",
				background: `linear-gradient(135deg, ${reel.gradientFrom}, ${reel.gradientTo})`,
			}}
		>
			{/* Right side actions */}
			<div className="absolute right-3 bottom-24 flex flex-col items-center gap-5">
				{/* Like */}
				<div className="flex flex-col items-center gap-1">
					<svg
						className="w-7 h-7 text-white"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						strokeWidth={1.5}
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
						/>
					</svg>
					<span className="text-white text-xs font-semibold">
						{formatCount(reel.likes)}
					</span>
				</div>
				{/* Comment */}
				<div className="flex flex-col items-center gap-1">
					<svg
						className="w-7 h-7 text-white"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						strokeWidth={1.5}
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z"
						/>
					</svg>
					<span className="text-white text-xs font-semibold">
						{formatCount(reel.comments)}
					</span>
				</div>
				{/* Share */}
				<svg
					className="w-7 h-7 text-white"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={1.5}
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
					/>
				</svg>
				{/* More */}
				<svg
					className="w-7 h-7 text-white"
					fill="currentColor"
					viewBox="0 0 24 24"
				>
					<circle cx="5" cy="12" r="2" />
					<circle cx="12" cy="12" r="2" />
					<circle cx="19" cy="12" r="2" />
				</svg>
			</div>

			{/* Bottom info */}
			<div className="absolute left-3 right-14 bottom-6">
				<div className="flex items-center gap-2 mb-2">
					<img
						src={reel.avatarUrl}
						alt=""
						className="w-8 h-8 rounded-full"
					/>
					<span className="text-white text-[13px] font-semibold">
						{reel.username}
					</span>
					<button className="text-white text-[13px] font-semibold border border-white rounded-md px-2 py-0.5">
						Follow
					</button>
				</div>
				<p className="text-white text-[13px] leading-snug mb-2">
					{reel.caption}
				</p>
				<div className="flex items-center gap-2">
					<svg
						className="w-3.5 h-3.5 text-white"
						fill="currentColor"
						viewBox="0 0 24 24"
					>
						<path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
					</svg>
					<span className="text-white text-[11px] truncate">
						{reel.audioName}
					</span>
				</div>
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  User's full-screen reel                                            */
/* ------------------------------------------------------------------ */
function UserFullScreenReel({
	post,
	dark,
}: {
	post: InstagramPreviewProps["post"];
	dark: boolean;
}) {
	return (
		<div
			className="relative w-full rounded-lg overflow-hidden ring-2 ring-blue-500 ring-offset-2 ring-offset-black"
			style={{ aspectRatio: "9/16" }}
		>
			{post.reelThumbnailUrl || post.imageUrl ? (
				<img
					src={post.reelThumbnailUrl || post.imageUrl}
					alt=""
					className="w-full h-full object-cover"
				/>
			) : (
				<div className="w-full h-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center">
					<svg
						className="w-16 h-16 text-white/40"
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
			{/* Right side actions */}
			<div className="absolute right-3 bottom-24 flex flex-col items-center gap-5">
				<div className="flex flex-col items-center gap-1">
					<svg
						className="w-7 h-7 text-white"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						strokeWidth={1.5}
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
						/>
					</svg>
					<span className="text-white text-xs font-semibold">0</span>
				</div>
				<div className="flex flex-col items-center gap-1">
					<svg
						className="w-7 h-7 text-white"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						strokeWidth={1.5}
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z"
						/>
					</svg>
					<span className="text-white text-xs font-semibold">0</span>
				</div>
				<svg
					className="w-7 h-7 text-white"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={1.5}
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
					/>
				</svg>
			</div>
			{/* Bottom info */}
			<div className="absolute left-3 right-14 bottom-6">
				<div className="flex items-center gap-2 mb-2">
					{post.avatarUrl ? (
						<img
							src={post.avatarUrl}
							alt=""
							className="w-8 h-8 rounded-full"
						/>
					) : (
						<div className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white text-xs font-bold">
							{(post.username || "?").charAt(0).toUpperCase()}
						</div>
					)}
					<span className="text-white text-[13px] font-semibold">
						{post.username || "your.username"}
					</span>
				</div>
				{post.caption && (
					<p className="text-white text-[13px] leading-snug">
						{post.caption}
					</p>
				)}
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Main export — Reels Preview                                        */
/* ------------------------------------------------------------------ */
export function ReelsPreview({
	post,
	darkMode,
	device,
	shuffleKey,
}: InstagramPreviewProps) {
	const dark = darkMode;
	const isMobile = device === "mobile";
	const shuffled = shuffleArray(SAMPLE_REELS, shuffleKey);

	// Deterministic user position
	let seed = shuffleKey;
	seed = (seed * 16807 + 11) % 2147483647;

	if (isMobile) {
		// Show as full-screen vertical scroll
		const visibleReels = shuffled.slice(0, 3);
		const userSlot = seed % (visibleReels.length + 1);

		const items: JSX.Element[] = [];
		let idx = 0;
		for (let i = 0; i <= visibleReels.length; i++) {
			if (i === userSlot) {
				items.push(
					<UserFullScreenReel key="user" post={post} dark={dark} />,
				);
			}
			if (idx < visibleReels.length) {
				items.push(
					<FullScreenReel
						key={`r-${idx}`}
						reel={visibleReels[idx]}
						dark={dark}
					/>,
				);
				idx++;
			}
		}

		return (
			<div className="bg-black min-h-[600px]">
				{/* Top bar */}
				<div className="flex items-center justify-between px-4 py-3">
					<span className="text-white text-lg font-bold">Reels</span>
					<svg
						className="w-6 h-6 text-white"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						strokeWidth={1.5}
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
						/>
					</svg>
				</div>
				<div className="space-y-2 px-1">{items}</div>
				{/* Bottom nav */}
				<div className="sticky bottom-0 flex items-center justify-around py-2 bg-black border-t border-[#262626]">
					{[false, false, true, false, false].map((active, i) => (
						<div
							key={i}
							className={`w-7 h-7 rounded ${active ? "bg-white" : "bg-[#333]"}`}
						/>
					))}
				</div>
			</div>
		);
	}

	// Desktop: grid of reel thumbnails
	const gridReels = shuffled.slice(0, 11);
	const userSlot = seed % (gridReels.length + 1);

	const gridItems: JSX.Element[] = [];
	let gIdx = 0;
	for (let i = 0; i <= gridReels.length; i++) {
		if (i === userSlot) {
			gridItems.push(
				<UserReelThumb key="user" post={post} aspect="aspect-[9/16]" />,
			);
		}
		if (gIdx < gridReels.length) {
			gridItems.push(
				<ReelThumb
					key={`g-${gIdx}`}
					reel={gridReels[gIdx]}
					aspect="aspect-[9/16]"
				/>,
			);
			gIdx++;
		}
	}

	const textPrimary = dark ? "text-white" : "text-[#262626]";
	const bgColor = dark ? "bg-black" : "bg-white";
	const border = dark ? "border-[#262626]" : "border-[#dbdbdb]";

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
						className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm w-64 ${dark ? "bg-[#262626] text-[#8e8e8e]" : "bg-[#efefef] text-[#8e8e8e]"}`}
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

			{/* Reels grid */}
			<div className="max-w-[935px] mx-auto py-6 px-4">
				<div className="flex items-center gap-2 mb-4">
					<svg
						className={`w-5 h-5 ${textPrimary}`}
						fill="currentColor"
						viewBox="0 0 24 24"
					>
						<path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
					</svg>
					<h2 className={`text-base font-semibold ${textPrimary}`}>
						Reels
					</h2>
				</div>
				<div className="grid grid-cols-4 gap-1">{gridItems}</div>
			</div>
		</div>
	);
}
