import type { JSX } from "react";
import type { PreviewProps } from "./types";
import { SAMPLE_VIDEOS, shuffleVideos, type SampleVideo } from "./sampleVideos";

function FakeSearchResult({
	video,
	darkMode,
	isMobile,
	scale,
}: {
	video: SampleVideo;
	darkMode: boolean;
	isMobile: boolean;
	scale: number;
}) {
	if (isMobile) {
		return (
			<div className="flex flex-col gap-2">
				<div className="relative aspect-video w-full overflow-hidden bg-black">
					<img
						src={video.thumbnailUrl}
						alt=""
						className="w-full h-full object-cover"
					/>
					<span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs font-medium px-1 py-0.5 rounded">
						{video.duration}
					</span>
				</div>
				<div className="flex gap-3 px-3 pb-3">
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

	const thumbWidth = scale > 1 ? 460 : 360;
	return (
		<div className="flex gap-4">
			<div
				className="relative shrink-0 rounded-xl overflow-hidden bg-black"
				style={{ width: thumbWidth * scale }}
			>
				<div className="aspect-video">
					<img
						src={video.thumbnailUrl}
						alt=""
						className="w-full h-full object-cover"
					/>
					<span
						className="absolute bottom-1 right-1 bg-black/80 text-white font-medium px-1 py-0.5 rounded"
						style={{ fontSize: 12 * scale }}
					>
						{video.duration}
					</span>
				</div>
			</div>
			<div className="flex-1 min-w-0 py-1">
				<h3
					className={`font-normal leading-snug line-clamp-2 ${darkMode ? "text-[#f1f1f1]" : "text-[#0f0f0f]"}`}
					style={{ fontSize: 18 * scale }}
				>
					{video.title}
				</h3>
				<p
					className={`mt-1 ${darkMode ? "text-[#aaa]" : "text-[#606060]"}`}
					style={{ fontSize: 12 * scale }}
				>
					{video.views} &middot; {video.age}
				</p>
				<div className="flex items-center gap-2 mt-3">
					<div
						className="rounded-full overflow-hidden shrink-0"
						style={{ width: 24 * scale, height: 24 * scale }}
					>
						<img
							src={video.channelAvatarUrl}
							alt=""
							className="w-full h-full object-cover"
						/>
					</div>
					<span
						className={`${darkMode ? "text-[#aaa]" : "text-[#606060]"}`}
						style={{ fontSize: 12 * scale }}
					>
						{video.channelName}
					</span>
				</div>
				<p
					className={`mt-2 line-clamp-2 ${darkMode ? "text-[#aaa]" : "text-[#606060]"}`}
					style={{ fontSize: 12 * scale }}
				>
					{video.description.length > 150
						? `${video.description.slice(0, 150)}...`
						: video.description}
				</p>
			</div>
		</div>
	);
}

function SearchResult({
	post,
	darkMode,
	device,
	scale,
}: Omit<PreviewProps, "shuffleKey"> & { scale: number }) {
	const isMobile = device === "mobile";

	if (isMobile) {
		return (
			<div className="flex flex-col gap-2">
				{/* Full-width thumbnail on mobile */}
				<div className="relative aspect-video w-full overflow-hidden bg-black">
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
				<div className="flex gap-3 px-3 pb-3">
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

	// Desktop / TV: horizontal layout
	const thumbWidth = device === "tv" ? 460 : 360;

	return (
		<div className="flex gap-4">
			{/* Thumbnail */}
			<div
				className="relative shrink-0 rounded-xl overflow-hidden bg-black"
				style={{ width: thumbWidth * scale }}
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
									width: 48 * scale,
									height: 48 * scale,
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
							style={{ fontSize: 12 * scale }}
						>
							{post.duration}
						</span>
					)}
				</div>
			</div>

			{/* Info */}
			<div className="flex-1 min-w-0 py-1">
				<h3
					className={`font-normal leading-snug line-clamp-2 ${darkMode ? "text-[#f1f1f1]" : "text-[#0f0f0f]"}`}
					style={{ fontSize: 18 * scale }}
				>
					{post.title || "Video title"}
				</h3>
				<p
					className={`mt-1 ${darkMode ? "text-[#aaa]" : "text-[#606060]"}`}
					style={{ fontSize: 12 * scale }}
				>
					0 views &middot; Just now
				</p>
				<div className="flex items-center gap-2 mt-3">
					<div
						className="rounded-full overflow-hidden shrink-0"
						style={{ width: 24 * scale, height: 24 * scale }}
					>
						{post.channelAvatarUrl ? (
							<img
								src={post.channelAvatarUrl}
								alt=""
								className="w-full h-full object-cover"
							/>
						) : (
							<div
								className={`w-full h-full flex items-center justify-center text-white font-bold ${darkMode ? "bg-[#555]" : "bg-gray-400"}`}
								style={{ fontSize: 10 * scale }}
							>
								{post.channelName?.[0]?.toUpperCase() || "C"}
							</div>
						)}
					</div>
					<span
						className={`${darkMode ? "text-[#aaa]" : "text-[#606060]"}`}
						style={{ fontSize: 12 * scale }}
					>
						{post.channelName || "Channel name"}
					</span>
				</div>
				<p
					className={`mt-2 line-clamp-2 ${darkMode ? "text-[#aaa]" : "text-[#606060]"}`}
					style={{ fontSize: 12 * scale }}
				>
					{(post.description || "Video description...").length > 150
						? `${(post.description || "Video description...").slice(0, 150)}...`
						: post.description || "Video description..."}
				</p>
			</div>
		</div>
	);
}

export function SearchPreview({
	post,
	darkMode,
	device,
	shuffleKey,
}: PreviewProps) {
	const isMobile = device === "mobile";
	const scale = device === "tv" ? 1.4 : 1;
	const padding =
		device === "tv" ? "px-24 py-6" : isMobile ? "py-3" : "px-16 py-4";
	const gap = isMobile ? "gap-0" : device === "tv" ? "gap-6" : "gap-4";

	const totalSlots = 5;
	const shuffled = shuffleVideos(SAMPLE_VIDEOS, shuffleKey);
	const samples = shuffled.slice(0, totalSlots - 1);
	let seed = shuffleKey;
	seed = (seed * 16807 + 11) % 2147483647;
	const userSlot = seed % totalSlots;

	const items: JSX.Element[] = [];
	let sampleIdx = 0;
	for (let i = 0; i < totalSlots; i++) {
		if (i === userSlot) {
			items.push(
				<SearchResult
					key="user"
					post={post}
					darkMode={darkMode}
					device={device}
					scale={scale}
				/>,
			);
		} else {
			items.push(
				<FakeSearchResult
					key={sampleIdx}
					video={samples[sampleIdx]}
					darkMode={darkMode}
					isMobile={isMobile}
					scale={scale}
				/>,
			);
			sampleIdx++;
		}
	}

	return <div className={`flex flex-col ${gap} ${padding}`}>{items}</div>;
}
