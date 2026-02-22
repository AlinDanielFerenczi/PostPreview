import type { PreviewProps } from "./types";
import { SAMPLE_VIDEOS, shuffleVideos, type SampleVideo } from "./sampleVideos";

function FakeVideoCard({
	video,
	darkMode,
	scale,
}: {
	video: SampleVideo;
	darkMode: boolean;
	scale: number;
}) {
	return (
		<div className="flex flex-col gap-3 cursor-pointer">
			{/* Thumbnail */}
			<div className="relative aspect-video rounded-xl overflow-hidden bg-black">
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
			{/* Info */}
			<div className="flex gap-3">
				<div
					className="rounded-full shrink-0 overflow-hidden"
					style={{ width: 36 * scale, height: 36 * scale }}
				>
					<img
						src={video.channelAvatarUrl}
						alt=""
						className="w-full h-full object-cover"
					/>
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
		</div>
	);
}

function UserVideoCard({
	post,
	darkMode,
	scale,
}: Omit<PreviewProps, "shuffleKey"> & { scale: number }) {
	return (
		<div className="flex flex-col gap-3 cursor-pointer group">
			{/* Thumbnail */}
			<div className="relative aspect-video rounded-xl overflow-hidden bg-black">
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
							style={{ width: 48 * scale, height: 48 * scale }}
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
			{/* Info */}
			<div className="flex gap-3">
				<div
					className="rounded-full shrink-0 overflow-hidden"
					style={{ width: 36 * scale, height: 36 * scale }}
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
							style={{ fontSize: 14 * scale }}
						>
							{post.channelName?.[0]?.toUpperCase() || "C"}
						</div>
					)}
				</div>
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
		</div>
	);
}

export function ChannelPreview({
	post,
	darkMode,
	device,
	shuffleKey,
}: PreviewProps) {
	const scale = device === "tv" ? 1.4 : 1;
	const cols =
		device === "mobile"
			? "grid-cols-1"
			: device === "desktop"
				? "grid-cols-4"
				: "grid-cols-5";
	const gap = device === "tv" ? "gap-6" : "gap-4";
	const padding = device === "tv" ? "p-8" : "p-4";

	const totalSlots = device === "mobile" ? 5 : device === "desktop" ? 8 : 10;

	const shuffled = shuffleVideos(SAMPLE_VIDEOS, shuffleKey);
	const samples = shuffled.slice(0, totalSlots - 1);
	// Deterministic user position from shuffleKey
	let seed = shuffleKey;
	seed = (seed * 16807 + 11) % 2147483647;
	const userSlot = seed % totalSlots;

	return (
		<div className={`grid ${cols} ${gap} ${padding}`}>
			{Array.from({ length: totalSlots }).map((_, i) => {
				if (i === userSlot) {
					return (
						<UserVideoCard
							key="user"
							post={post}
							darkMode={darkMode}
							device={device}
							scale={scale}
						/>
					);
				}
				const sampleIdx = i < userSlot ? i : i - 1;
				const video = samples[sampleIdx];
				return (
					<FakeVideoCard
						key={sampleIdx}
						video={video}
						darkMode={darkMode}
						scale={scale}
					/>
				);
			})}
		</div>
	);
}
