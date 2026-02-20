import type { InstagramPreviewProps } from "./types";
import {
	SAMPLE_IG_POSTS,
	shuffleArray,
	formatCount,
	type SampleIGPost,
} from "./sampleData";
import type { JSX } from "react";

/* ------------------------------------------------------------------ */
/*  Verified badge                                                     */
/* ------------------------------------------------------------------ */
function VerifiedBadge() {
	return (
		<svg
			className="w-3.5 h-3.5 inline ml-0.5"
			viewBox="0 0 24 24"
			fill="#3897f0"
		>
			<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.4 14.6l-3.8-3.8 1.4-1.4 2.4 2.4 5.6-5.6 1.4 1.4-7 7z" />
		</svg>
	);
}

/* ------------------------------------------------------------------ */
/*  Action icons row                                                   */
/* ------------------------------------------------------------------ */
function PostActions({ dark }: { dark: boolean }) {
	const iconColor = dark ? "text-white" : "text-[#262626]";
	return (
		<div className="flex items-center justify-between px-3 pt-2 pb-1">
			<div className="flex items-center gap-4">
				{/* Heart */}
				<svg
					className={`w-6 h-6 ${iconColor} cursor-pointer`}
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
				{/* Comment */}
				<svg
					className={`w-6 h-6 ${iconColor} cursor-pointer`}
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
				{/* Share */}
				<svg
					className={`w-6 h-6 ${iconColor} cursor-pointer`}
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
			{/* Bookmark */}
			<svg
				className={`w-6 h-6 ${iconColor} cursor-pointer`}
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.5}
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
				/>
			</svg>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Sample post in feed (uses color block as image)                    */
/* ------------------------------------------------------------------ */
function SampleFeedPost({
	post,
	dark,
	color,
}: {
	post: SampleIGPost;
	dark: boolean;
	color: string;
}) {
	const textPrimary = dark ? "text-white" : "text-[#262626]";
	const textSecondary = dark ? "text-[#a8a8a8]" : "text-[#8e8e8e]";
	const bg = dark ? "bg-black" : "bg-white";
	const border = dark ? "border-[#262626]" : "border-[#dbdbdb]";

	return (
		<div className={`${bg} border-b ${border}`}>
			{/* Header */}
			<div className="flex items-center gap-2.5 px-3 py-2.5">
				<div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-pink-500 ring-offset-1 ring-offset-white">
					<img
						src={post.avatarUrl}
						alt=""
						className="w-full h-full object-cover"
					/>
				</div>
				<div className="flex-1 min-w-0">
					<p
						className={`text-[13px] font-semibold ${textPrimary} leading-tight`}
					>
						{post.username}
						{post.isVerified && <VerifiedBadge />}
					</p>
				</div>
				<svg
					className={`w-5 h-5 ${textPrimary}`}
					fill="currentColor"
					viewBox="0 0 24 24"
				>
					<circle cx="5" cy="12" r="2" />
					<circle cx="12" cy="12" r="2" />
					<circle cx="19" cy="12" r="2" />
				</svg>
			</div>

			{/* Image — color block */}
			<div
				className="w-full aspect-square"
				style={{ backgroundColor: color }}
			/>

			{/* Actions */}
			<PostActions dark={dark} />

			{/* Likes */}
			<div className={`px-3 pb-0.5`}>
				<p className={`text-[13px] font-semibold ${textPrimary}`}>
					{formatCount(post.likes)} likes
				</p>
			</div>

			{/* Caption */}
			<div className={`px-3 pb-1`}>
				<p className={`text-[13px] ${textPrimary} leading-snug`}>
					<span className="font-semibold">{post.username}</span>{" "}
					{post.caption.length > 100
						? post.caption.slice(0, 100) + "..."
						: post.caption}
				</p>
			</div>

			{/* Time */}
			<div className={`px-3 pb-3`}>
				<p className={`text-[10px] ${textSecondary} uppercase`}>
					{post.timeAgo} ago
				</p>
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  User's post in feed                                                */
/* ------------------------------------------------------------------ */
function UserFeedPost({
	post,
	dark,
}: {
	post: InstagramPreviewProps["post"];
	dark: boolean;
}) {
	const textPrimary = dark ? "text-white" : "text-[#262626]";
	const textSecondary = dark ? "text-[#a8a8a8]" : "text-[#8e8e8e]";
	const bg = dark ? "bg-black" : "bg-white";
	const border = dark ? "border-[#262626]" : "border-[#dbdbdb]";

	return (
		<div
			className={`${bg} border-b ${border} ring-2 ring-blue-500 ring-offset-2 ${dark ? "ring-offset-black" : "ring-offset-white"}`}
		>
			{/* Header */}
			<div className="flex items-center gap-2.5 px-3 py-2.5">
				{post.avatarUrl ? (
					<div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-pink-500 ring-offset-1 ring-offset-white">
						<img
							src={post.avatarUrl}
							alt=""
							className="w-full h-full object-cover"
						/>
					</div>
				) : (
					<div
						className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${dark ? "bg-[#333] text-[#aaa]" : "bg-[#e0e0e0] text-[#666]"}`}
					>
						{(post.username || "?").charAt(0).toUpperCase()}
					</div>
				)}
				<div className="flex-1 min-w-0">
					<p
						className={`text-[13px] font-semibold ${textPrimary} leading-tight`}
					>
						{post.username || "your.username"}
					</p>
				</div>
				<svg
					className={`w-5 h-5 ${textPrimary}`}
					fill="currentColor"
					viewBox="0 0 24 24"
				>
					<circle cx="5" cy="12" r="2" />
					<circle cx="12" cy="12" r="2" />
					<circle cx="19" cy="12" r="2" />
				</svg>
			</div>

			{/* Image */}
			{post.imageUrl ? (
				<div className="w-full aspect-square bg-black">
					<img
						src={post.imageUrl}
						alt=""
						className="w-full h-full object-cover"
					/>
				</div>
			) : (
				<div
					className={`w-full aspect-square flex items-center justify-center ${dark ? "bg-[#1a1a1a]" : "bg-[#f0f0f0]"}`}
				>
					<svg
						className={`w-16 h-16 ${dark ? "text-[#444]" : "text-[#ccc]"}`}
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

			{/* Actions */}
			<PostActions dark={dark} />

			{/* Likes */}
			<div className={`px-3 pb-0.5`}>
				<p className={`text-[13px] font-semibold ${textPrimary}`}>
					0 likes
				</p>
			</div>

			{/* Caption */}
			{post.caption && (
				<div className={`px-3 pb-1`}>
					<p className={`text-[13px] ${textPrimary} leading-snug`}>
						<span className="font-semibold">
							{post.username || "your.username"}
						</span>{" "}
						{post.caption}
					</p>
				</div>
			)}

			{/* Time */}
			<div className={`px-3 pb-3`}>
				<p className={`text-[10px] ${textSecondary} uppercase`}>
					Just now
				</p>
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Stories bar                                                        */
/* ------------------------------------------------------------------ */
function StoriesBar({ dark }: { dark: boolean }) {
	const border = dark ? "border-[#262626]" : "border-[#dbdbdb]";
	const textPrimary = dark ? "text-white" : "text-[#262626]";
	const names = [
		"your_story",
		"travel_co",
		"foodie_m",
		"art_daily",
		"tech_n",
		"fit_life",
		"music_v",
	];

	return (
		<div className={`border-b ${border} px-3 py-3 overflow-x-auto`}>
			<div className="flex gap-4">
				{names.map((name, i) => (
					<div
						key={name}
						className="flex flex-col items-center gap-1 shrink-0"
					>
						<div
							className={`w-16 h-16 rounded-full ${
								i === 0
									? dark
										? "bg-[#333] border-2 border-[#444]"
										: "bg-[#f0f0f0] border-2 border-[#ddd]"
									: "bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 p-[2px]"
							}`}
						>
							{i > 0 && (
								<div
									className={`w-full h-full rounded-full ${dark ? "bg-black" : "bg-white"} p-[2px]`}
								>
									<div
										className={`w-full h-full rounded-full ${dark ? "bg-[#333]" : "bg-[#e0e0e0]"}`}
									/>
								</div>
							)}
							{i === 0 && (
								<div className="w-full h-full rounded-full flex items-center justify-center">
									<svg
										className={`w-6 h-6 ${dark ? "text-[#0095f6]" : "text-[#0095f6]"}`}
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
										strokeWidth={2}
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											d="M12 4.5v15m7.5-7.5h-15"
										/>
									</svg>
								</div>
							)}
						</div>
						<span
							className={`text-[11px] ${textPrimary} truncate w-16 text-center`}
						>
							{name}
						</span>
					</div>
				))}
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Main export — Feed Preview                                         */
/* ------------------------------------------------------------------ */
export function FeedPreview({
	post,
	darkMode,
	device,
	shuffleKey,
	colorTheme,
}: InstagramPreviewProps) {
	const dark = darkMode;
	const isMobile = device === "mobile";

	const shuffled = shuffleArray(SAMPLE_IG_POSTS, shuffleKey);
	const feedPosts = shuffled.slice(0, isMobile ? 4 : 5);

	// Determine user-post position
	let seed = shuffleKey;
	seed = (seed * 16807 + 11) % 2147483647;
	const userSlot = seed % (feedPosts.length + 1);

	// Assign colors from theme to sample posts
	const shuffledColors = shuffleArray(colorTheme.colors, shuffleKey);

	// Build feed items
	const items: JSX.Element[] = [];
	let sampleIdx = 0;
	for (let i = 0; i <= feedPosts.length; i++) {
		if (i === userSlot) {
			items.push(<UserFeedPost key="user" post={post} dark={dark} />);
		}
		if (sampleIdx < feedPosts.length) {
			items.push(
				<SampleFeedPost
					key={`s-${sampleIdx}`}
					post={feedPosts[sampleIdx]}
					dark={dark}
					color={shuffledColors[sampleIdx % shuffledColors.length]}
				/>,
			);
			sampleIdx++;
		}
	}

	const bgColor = dark ? "bg-black" : "bg-white";
	const border = dark ? "border-[#262626]" : "border-[#dbdbdb]";
	const textPrimary = dark ? "text-white" : "text-[#262626]";

	if (isMobile) {
		return (
			<div className={`${bgColor} min-h-[600px]`}>
				{/* Top nav */}
				<div
					className={`flex items-center justify-between px-4 py-2.5 border-b ${border}`}
				>
					<svg
						className={`w-[103px] h-[29px] ${textPrimary}`}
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
					<div className="flex items-center gap-4">
						<svg
							className={`w-6 h-6 ${textPrimary}`}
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
						<svg
							className={`w-6 h-6 ${textPrimary}`}
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
							strokeWidth={1.5}
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
							/>
						</svg>
					</div>
				</div>

				{/* Stories */}
				<StoriesBar dark={dark} />

				{/* Feed */}
				<div>{items}</div>

				{/* Bottom nav */}
				<div
					className={`sticky bottom-0 flex items-center justify-around py-2 border-t ${border} ${bgColor}`}
				>
					{["Home", "Search", "Reels", "Shop", "Profile"].map(
						(label, i) => (
							<div
								key={label}
								className={`w-7 h-7 rounded ${
									i === 0
										? dark
											? "bg-white"
											: "bg-[#262626]"
										: dark
											? "bg-[#333]"
											: "bg-[#e0e0e0]"
								}`}
							/>
						),
					)}
				</div>
			</div>
		);
	}

	// Desktop layout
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
					{/* Search */}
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
					{/* Nav icons */}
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

			{/* Feed in center column */}
			<div className="max-w-[470px] mx-auto py-4">
				<StoriesBar dark={dark} />
				<div className="mt-2">{items}</div>
			</div>
		</div>
	);
}
