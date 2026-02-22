import type { JSX } from "react";
import type { PreviewProps } from "./types";
import { SAMPLE_VIDEOS, shuffleVideos, type SampleVideo } from "./sampleVideos";

function FakeCardMobile({
	video,
	darkMode,
}: {
	video: SampleVideo;
	darkMode: boolean;
}) {
	return (
		<div className="flex flex-col gap-2">
			<div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
				<img
					src={video.thumbnailUrl}
					alt=""
					className="w-full h-full object-cover"
				/>
				<span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs font-medium px-1 py-0.5 rounded">
					{video.duration}
				</span>
			</div>
			<div className="flex gap-3 px-3 pb-2">
				<div className="w-9 h-9 rounded-full shrink-0 overflow-hidden">
					<img
						src={video.channelAvatarUrl}
						alt=""
						className="w-full h-full object-cover"
					/>
				</div>
				<div className="flex-1 min-w-0">
					<h3
						className={`text-sm font-medium leading-snug line-clamp-2 ${darkMode ? "text-[#f1f1f1]" : "text-[#0f0f0f]"}`}
					>
						{video.title}
					</h3>
					<p
						className={`text-xs mt-0.5 ${darkMode ? "text-[#aaa]" : "text-[#606060]"}`}
					>
						{video.channelName} &middot; {video.views} &middot;{" "}
						{video.age}
					</p>
				</div>
			</div>
		</div>
	);
}

function FakeCardDesktop({
	video,
	darkMode,
	scale,
}: {
	video: SampleVideo;
	darkMode: boolean;
	scale: number;
}) {
	return (
		<div className="flex gap-2 cursor-pointer">
			<div
				className="relative shrink-0 rounded-lg overflow-hidden bg-black"
				style={{ width: 168 * scale }}
			>
				<div className="aspect-video">
					<img
						src={video.thumbnailUrl}
						alt=""
						className="w-full h-full object-cover"
					/>
					<span
						className="absolute bottom-1 right-1 bg-black/80 text-white font-medium px-1 py-0.5 rounded"
						style={{ fontSize: 11 * scale }}
					>
						{video.duration}
					</span>
				</div>
			</div>
			<div className="flex-1 min-w-0">
				<h3
					className={`font-medium leading-snug line-clamp-2 ${darkMode ? "text-[#f1f1f1]" : "text-[#0f0f0f]"}`}
					style={{ fontSize: 14 * scale }}
				>
					{video.title}
				</h3>
				<p
					className={`mt-0.5 ${darkMode ? "text-[#aaa]" : "text-[#606060]"}`}
					style={{ fontSize: 12 * scale }}
				>
					{video.channelName}
				</p>
				<p
					className={`${darkMode ? "text-[#aaa]" : "text-[#606060]"}`}
					style={{ fontSize: 12 * scale }}
				>
					{video.views} &middot; {video.age}
				</p>
			</div>
		</div>
	);
}

function RecommendedCard({
	post,
	darkMode,
	device,
	scale,
}: Omit<PreviewProps, "shuffleKey"> & { scale: number }) {
	const isMobile = device === "mobile";

	if (isMobile) {
		return (
			<div className="flex flex-col gap-2">
				<div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
					{post.thumbnailUrl ? (
						<img
							src={post.thumbnailUrl}
							alt=""
							className="w-full h-full object-cover"
						/>
					) : (
						<div
							className={`w-full h-full ${darkMode ? "bg-[#272727]" : "bg-gray-300"} flex items-center justify-center`}
						>
							<svg
								className={`w-12 h-12 ${darkMode ? "text-[#555]" : "text-gray-400"}`}
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={1.5}
									d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
								/>
							</svg>
						</div>
					)}
					{post.duration && (
						<span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs font-medium px-1 py-0.5 rounded">
							{post.duration}
						</span>
					)}
				</div>
				<div className="flex gap-3 px-3 pb-2">
					<div className="w-9 h-9 rounded-full shrink-0 overflow-hidden">
						{post.channelAvatarUrl ? (
							<img
								src={post.channelAvatarUrl}
								alt=""
								className="w-full h-full object-cover"
							/>
						) : (
							<div
								className={`w-full h-full flex items-center justify-center text-white text-sm font-bold ${darkMode ? "bg-[#555]" : "bg-gray-400"}`}
							>
								{post.channelName?.[0]?.toUpperCase() || "C"}
							</div>
						)}
					</div>
					<div className="flex-1 min-w-0">
						<h3
							className={`text-sm font-medium leading-snug line-clamp-2 ${darkMode ? "text-[#f1f1f1]" : "text-[#0f0f0f]"}`}
						>
							{post.title || "Video title"}
						</h3>
						<p
							className={`text-xs mt-0.5 ${darkMode ? "text-[#aaa]" : "text-[#606060]"}`}
						>
							{post.channelName || "Channel name"} &middot; 0
							views &middot; Just now
						</p>
					</div>
				</div>
			</div>
		);
	}

	// Desktop / TV: compact horizontal card
	return (
		<div className="flex gap-2 cursor-pointer group">
			{/* Thumbnail */}
			<div
				className="relative shrink-0 rounded-lg overflow-hidden bg-black"
				style={{ width: 168 * scale }}
			>
				<div className="aspect-video">
					{post.thumbnailUrl ? (
						<img
							src={post.thumbnailUrl}
							alt=""
							className="w-full h-full object-cover"
						/>
					) : (
						<div
							className={`w-full h-full ${darkMode ? "bg-[#272727]" : "bg-gray-300"} flex items-center justify-center`}
						>
							<svg
								className={`${darkMode ? "text-[#555]" : "text-gray-400"}`}
								style={{
									width: 24 * scale,
									height: 24 * scale,
								}}
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={1.5}
									d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
								/>
							</svg>
						</div>
					)}
					{post.duration && (
						<span
							className="absolute bottom-1 right-1 bg-black/80 text-white font-medium px-1 py-0.5 rounded"
							style={{ fontSize: 11 * scale }}
						>
							{post.duration}
						</span>
					)}
				</div>
			</div>

			{/* Info */}
			<div className="flex-1 min-w-0">
				<h3
					className={`font-medium leading-snug line-clamp-2 ${darkMode ? "text-[#f1f1f1]" : "text-[#0f0f0f]"}`}
					style={{ fontSize: 14 * scale }}
				>
					{post.title || "Video title"}
				</h3>
				<p
					className={`mt-0.5 ${darkMode ? "text-[#aaa]" : "text-[#606060]"}`}
					style={{ fontSize: 12 * scale }}
				>
					{post.channelName || "Channel name"}
				</p>
				<p
					className={`${darkMode ? "text-[#aaa]" : "text-[#606060]"}`}
					style={{ fontSize: 12 * scale }}
				>
					0 views &middot; Just now
				</p>
			</div>
		</div>
	);
}

export function RecommendedPreview({
	post,
	darkMode,
	device,
	shuffleKey,
}: PreviewProps) {
	const isMobile = device === "mobile";
	const scale = device === "tv" ? 1.4 : 1;

	const totalSlots = isMobile ? 5 : 6;
	const shuffled = shuffleVideos(SAMPLE_VIDEOS, shuffleKey);
	const samples = shuffled.slice(0, totalSlots - 1);
	let seed = shuffleKey;
	seed = (seed * 16807 + 11) % 2147483647;
	const userSlot = seed % totalSlots;

	if (isMobile) {
		const items: JSX.Element[] = [];
		let sIdx = 0;
		for (let i = 0; i < totalSlots; i++) {
			if (i === userSlot) {
				items.push(
					<RecommendedCard
						key="user"
						post={post}
						darkMode={darkMode}
						device={device}
						scale={scale}
					/>,
				);
			} else {
				items.push(
					<FakeCardMobile
						key={sIdx}
						video={samples[sIdx]}
						darkMode={darkMode}
					/>,
				);
				sIdx++;
			}
		}
		return <div className="flex flex-col gap-2 py-2">{items}</div>;
	}

	// Desktop/TV: simulate the recommended sidebar next to a main video area
	const sidebarWidth = device === "tv" ? 500 : 400;

	return (
		<div className="flex gap-6 p-4" style={{ minHeight: 500 * scale }}>
			{/* Simulated main video player area */}
			<div className="flex-1 min-w-0">
				<div
					className={`aspect-video rounded-xl ${darkMode ? "bg-[#272727]" : "bg-gray-200"} flex items-center justify-center`}
				>
					<svg
						className={`${darkMode ? "text-[#555]" : "text-gray-400"}`}
						style={{ width: 64 * scale, height: 64 * scale }}
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={1}
							d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 010 1.972l-11.54 6.347a1.125 1.125 0 01-1.667-.986V5.653z"
						/>
					</svg>
				</div>
				<div className="mt-3">
					<div
						className={`rounded ${darkMode ? "bg-[#272727]" : "bg-gray-200"} animate-pulse w-3/4`}
						style={{ height: 20 * scale }}
					/>
					<div
						className={`rounded mt-2 ${darkMode ? "bg-[#272727]" : "bg-gray-200"} animate-pulse w-1/3`}
						style={{ height: 14 * scale }}
					/>
				</div>
			</div>

			{/* Recommended sidebar */}
			<div
				className="shrink-0 flex flex-col gap-3"
				style={{ width: sidebarWidth * scale }}
			>
				{(() => {
					const items: JSX.Element[] = [];
					let sIdx = 0;
					for (let i = 0; i < totalSlots; i++) {
						if (i === userSlot) {
							items.push(
								<RecommendedCard
									key="user"
									post={post}
									darkMode={darkMode}
									device={device}
									scale={scale}
								/>,
							);
						} else {
							items.push(
								<FakeCardDesktop
									key={sIdx}
									video={samples[sIdx]}
									darkMode={darkMode}
									scale={scale}
								/>,
							);
							sIdx++;
						}
					}
					return items;
				})()}
			</div>
		</div>
	);
}
