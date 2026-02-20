import type { InstagramProfilePreviewProps } from "./types";
import { shuffleArray, formatCount } from "./sampleData";

/* ------------------------------------------------------------------ */
/*  Verified badge                                                     */
/* ------------------------------------------------------------------ */
function VerifiedBadge({ size = 18 }: { size?: number }) {
	return (
		<svg
			style={{ width: size, height: size }}
			className="inline ml-1"
			viewBox="0 0 24 24"
			fill="#3897f0"
		>
			<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.4 14.6l-3.8-3.8 1.4-1.4 2.4 2.4 5.6-5.6 1.4 1.4-7 7z" />
		</svg>
	);
}

/* ------------------------------------------------------------------ */
/*  Stat display                                                       */
/* ------------------------------------------------------------------ */
function Stat({
	value,
	label,
	dark,
}: {
	value: string;
	label: string;
	dark: boolean;
}) {
	const textPrimary = dark ? "text-white" : "text-[#262626]";
	const textSecondary = dark ? "text-[#a8a8a8]" : "text-[#8e8e8e]";
	return (
		<div className="text-center">
			<span className={`text-base font-semibold ${textPrimary}`}>
				{value}
			</span>
			<p className={`text-[13px] ${textSecondary}`}>{label}</p>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Profile tab icons                                                  */
/* ------------------------------------------------------------------ */
type ProfileTab = "posts" | "reels" | "tagged";

function TabIcon({
	tab,
	active,
	dark,
}: {
	tab: ProfileTab;
	active: boolean;
	dark: boolean;
}) {
	const color = active
		? dark
			? "text-white"
			: "text-[#262626]"
		: dark
			? "text-[#666]"
			: "text-[#8e8e8e]";

	if (tab === "posts") {
		return (
			<svg
				className={`w-5 h-5 ${color}`}
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.5}
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
				/>
			</svg>
		);
	}
	if (tab === "reels") {
		return (
			<svg
				className={`w-5 h-5 ${color}`}
				fill="currentColor"
				viewBox="0 0 24 24"
			>
				<path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
			</svg>
		);
	}
	// tagged
	return (
		<svg
			className={`w-5 h-5 ${color}`}
			fill="none"
			viewBox="0 0 24 24"
			stroke="currentColor"
			strokeWidth={1.5}
		>
			<path
				strokeLinecap="round"
				strokeLinejoin="round"
				d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
			/>
		</svg>
	);
}

/* ------------------------------------------------------------------ */
/*  Story highlight circle                                             */
/* ------------------------------------------------------------------ */
function StoryHighlight({ label, dark }: { label: string; dark: boolean }) {
	return (
		<div className="flex flex-col items-center gap-1 shrink-0">
			<div
				className={`w-16 h-16 rounded-full border ${
					dark
						? "border-[#363636] bg-[#1a1a1a]"
						: "border-[#dbdbdb] bg-[#fafafa]"
				} flex items-center justify-center`}
			>
				<svg
					className={`w-6 h-6 ${dark ? "text-[#555]" : "text-[#bbb]"}`}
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
			</div>
			<span
				className={`text-[11px] ${dark ? "text-white" : "text-[#262626]"} truncate w-16 text-center`}
			>
				{label}
			</span>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Grid cell — color block                                            */
/* ------------------------------------------------------------------ */
function GridPost({ color }: { color: string }) {
	return (
		<div
			className="aspect-square cursor-pointer group relative overflow-hidden"
			style={{ backgroundColor: color }}
		>
			<div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100">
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
function UserGridPost({ imageUrl }: { imageUrl: string }) {
	return (
		<div className="aspect-square cursor-pointer ring-2 ring-blue-500 ring-offset-1 ring-offset-transparent overflow-hidden relative">
			{imageUrl ? (
				<img
					src={imageUrl}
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
			<div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Main export — Profile Preview                                      */
/* ------------------------------------------------------------------ */
export function ProfilePreview({
	post,
	profile,
	darkMode,
	device,
	shuffleKey,
	colorTheme,
}: InstagramProfilePreviewProps) {
	const dark = darkMode;
	const isMobile = device === "mobile";

	const bgColor = dark ? "bg-black" : "bg-white";
	const textPrimary = dark ? "text-white" : "text-[#262626]";
	const textSecondary = dark ? "text-[#a8a8a8]" : "text-[#8e8e8e]";
	const border = dark ? "border-[#262626]" : "border-[#dbdbdb]";

	// Build grid — 3 rows of 3 = 9 cells for mobile, 4 rows for desktop = 12
	const totalCells = isMobile ? 9 : 12;
	const shuffledColors = shuffleArray(colorTheme.colors, shuffleKey);

	let seed = shuffleKey;
	seed = (seed * 16807 + 11) % 2147483647;
	const userSlot = seed % totalCells;

	const gridCells: JSX.Element[] = [];
	let colorIdx = 0;
	for (let i = 0; i < totalCells; i++) {
		if (i === userSlot) {
			gridCells.push(
				<UserGridPost key="user" imageUrl={post.imageUrl} />,
			);
		} else {
			gridCells.push(
				<GridPost
					key={`c-${i}`}
					color={shuffledColors[colorIdx % shuffledColors.length]}
				/>,
			);
			colorIdx++;
		}
	}

	const avatar = post.avatarUrl ? (
		<img
			src={post.avatarUrl}
			alt=""
			className={`${isMobile ? "w-20 h-20" : "w-[150px] h-[150px]"} rounded-full object-cover`}
		/>
	) : (
		<div
			className={`${isMobile ? "w-20 h-20" : "w-[150px] h-[150px]"} rounded-full flex items-center justify-center text-2xl font-bold ${
				dark ? "bg-[#333] text-[#aaa]" : "bg-[#e0e0e0] text-[#666]"
			}`}
		>
			{(post.username || "?").charAt(0).toUpperCase()}
		</div>
	);

	/* ---- Mobile Layout ---- */
	if (isMobile) {
		return (
			<div className={`${bgColor} min-h-[600px]`}>
				{/* Top bar */}
				<div
					className={`flex items-center justify-between px-4 py-2.5 border-b ${border}`}
				>
					<div className="flex items-center gap-1">
						<svg
							className={`w-3 h-3 ${textPrimary}`}
							fill="currentColor"
							viewBox="0 0 24 24"
						>
							<path d="M12 15.5l-8-8h16l-8 8z" />
						</svg>
						<span
							className={`font-semibold text-sm ${textPrimary}`}
						>
							{post.username || "your.username"}
							{profile.isVerified && <VerifiedBadge size={14} />}
						</span>
					</div>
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
								d="M12 4.5v15m7.5-7.5h-15"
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
								d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
							/>
						</svg>
					</div>
				</div>

				{/* Profile header */}
				<div className="px-4 py-4">
					<div className="flex items-center gap-6 mb-3">
						{/* Avatar with story ring */}
						<div className="shrink-0">
							<div className="p-[2px] rounded-full bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600">
								<div
									className={`p-[2px] rounded-full ${dark ? "bg-black" : "bg-white"}`}
								>
									{avatar}
								</div>
							</div>
						</div>
						{/* Stats */}
						<div className="flex-1 flex justify-around">
							<Stat
								value={formatCount(profile.postsCount)}
								label="posts"
								dark={dark}
							/>
							<Stat
								value={formatCount(profile.followersCount)}
								label="followers"
								dark={dark}
							/>
							<Stat
								value={formatCount(profile.followingCount)}
								label="following"
								dark={dark}
							/>
						</div>
					</div>
					{/* Name & bio */}
					<div className="mb-3">
						<p
							className={`text-[13px] font-semibold ${textPrimary}`}
						>
							{profile.displayName || post.username}
						</p>
						{profile.bio && (
							<p
								className={`text-[13px] ${textPrimary} mt-0.5 whitespace-pre-line`}
							>
								{profile.bio}
							</p>
						)}
						{profile.website && (
							<p className="text-[13px] text-[#00376b] dark:text-[#e0f1ff] font-semibold mt-0.5">
								{profile.website}
							</p>
						)}
					</div>
					{/* Action buttons */}
					<div className="flex gap-2">
						<button
							className={`flex-1 rounded-lg py-1.5 text-sm font-semibold ${
								dark
									? "bg-[#363636] text-white"
									: "bg-[#efefef] text-[#262626]"
							}`}
						>
							Edit profile
						</button>
						<button
							className={`flex-1 rounded-lg py-1.5 text-sm font-semibold ${
								dark
									? "bg-[#363636] text-white"
									: "bg-[#efefef] text-[#262626]"
							}`}
						>
							Share profile
						</button>
						<button
							className={`rounded-lg px-3 py-1.5 ${
								dark
									? "bg-[#363636] text-white"
									: "bg-[#efefef] text-[#262626]"
							}`}
						>
							<svg
								className="w-4 h-4"
								fill="currentColor"
								viewBox="0 0 24 24"
							>
								<path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
								<path d="M12 4c-4.418 0-8 3.582-8 8s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8z" />
							</svg>
						</button>
					</div>
				</div>

				{/* Story highlights */}
				{profile.storyHighlights.length > 0 && (
					<div
						className={`px-4 pb-2 overflow-x-auto border-b ${border}`}
					>
						<div className="flex gap-4 pb-2">
							{profile.storyHighlights.map((label) => (
								<StoryHighlight
									key={label}
									label={label}
									dark={dark}
								/>
							))}
						</div>
					</div>
				)}

				{/* Tab bar */}
				<div className={`flex border-b ${border}`}>
					{(["posts", "reels", "tagged"] as ProfileTab[]).map(
						(tab) => (
							<button
								key={tab}
								className={`flex-1 flex items-center justify-center py-2.5 cursor-pointer border-b-2 transition-colors ${
									tab === "posts"
										? dark
											? "border-white"
											: "border-[#262626]"
										: "border-transparent"
								}`}
							>
								<TabIcon
									tab={tab}
									active={tab === "posts"}
									dark={dark}
								/>
							</button>
						),
					)}
				</div>

				{/* Grid */}
				<div className="grid grid-cols-3 gap-0.5">{gridCells}</div>

				{/* Bottom nav */}
				<div
					className={`sticky bottom-0 flex items-center justify-around py-2 border-t ${border} ${bgColor}`}
				>
					{[false, false, false, false, true].map((active, i) => (
						<div
							key={i}
							className={`w-7 h-7 rounded-full ${
								active
									? dark
										? "ring-2 ring-white bg-[#333]"
										: "ring-2 ring-[#262626] bg-[#e0e0e0]"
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

	/* ---- Desktop Layout ---- */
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
								className={`w-6 h-6 rounded ${
									dark ? "bg-[#333]" : "bg-[#e0e0e0]"
								}`}
							/>
						))}
					</div>
				</div>
			</div>

			{/* Profile section */}
			<div className="max-w-[935px] mx-auto pt-8 pb-4 px-5">
				<div className="flex gap-20 items-start mb-10">
					{/* Avatar */}
					<div className="shrink-0">
						<div className="p-[3px] rounded-full bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600">
							<div
								className={`p-[3px] rounded-full ${dark ? "bg-black" : "bg-white"}`}
							>
								{avatar}
							</div>
						</div>
					</div>

					{/* Info */}
					<div className="flex-1 pt-2">
						<div className="flex items-center gap-4 mb-5">
							<h2
								className={`text-xl ${textPrimary} font-normal`}
							>
								{post.username || "your.username"}
							</h2>
							{profile.isVerified && <VerifiedBadge size={20} />}
							<button
								className={`rounded-lg px-4 py-1.5 text-sm font-semibold ${
									dark
										? "bg-[#363636] text-white"
										: "bg-[#efefef] text-[#262626]"
								}`}
							>
								Edit profile
							</button>
							<button
								className={`rounded-lg px-4 py-1.5 text-sm font-semibold ${
									dark
										? "bg-[#363636] text-white"
										: "bg-[#efefef] text-[#262626]"
								}`}
							>
								View archive
							</button>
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
									d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.204-.107-.397.165-.71.505-.78.929l-.15.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.506-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.108-1.204l-.526-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894z"
								/>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
								/>
							</svg>
						</div>

						{/* Stats row */}
						<div className="flex gap-10 mb-5">
							<span className={`text-base ${textPrimary}`}>
								<span className="font-semibold">
									{formatCount(profile.postsCount)}
								</span>{" "}
								posts
							</span>
							<span className={`text-base ${textPrimary}`}>
								<span className="font-semibold">
									{formatCount(profile.followersCount)}
								</span>{" "}
								followers
							</span>
							<span className={`text-base ${textPrimary}`}>
								<span className="font-semibold">
									{formatCount(profile.followingCount)}
								</span>{" "}
								following
							</span>
						</div>

						{/* Name & bio */}
						<div>
							<p
								className={`text-sm font-semibold ${textPrimary}`}
							>
								{profile.displayName || post.username}
							</p>
							{profile.bio && (
								<p
									className={`text-sm ${textPrimary} mt-0.5 whitespace-pre-line`}
								>
									{profile.bio}
								</p>
							)}
							{profile.website && (
								<p className="text-sm text-[#00376b] font-semibold mt-0.5">
									{profile.website}
								</p>
							)}
						</div>
					</div>
				</div>

				{/* Story highlights */}
				{profile.storyHighlights.length > 0 && (
					<div className={`flex gap-8 mb-6 pb-6 border-b ${border}`}>
						{profile.storyHighlights.map((label) => (
							<StoryHighlight
								key={label}
								label={label}
								dark={dark}
							/>
						))}
					</div>
				)}
			</div>

			{/* Tab bar */}
			<div className={`border-t ${border}`}>
				<div className="max-w-[935px] mx-auto flex justify-center gap-16">
					{(["posts", "reels", "tagged"] as ProfileTab[]).map(
						(tab) => (
							<button
								key={tab}
								className={`flex items-center gap-1.5 py-3 cursor-pointer uppercase tracking-wider text-xs font-semibold border-t-2 transition-colors ${
									tab === "posts"
										? dark
											? "border-white text-white"
											: "border-[#262626] text-[#262626]"
										: `border-transparent ${textSecondary}`
								}`}
							>
								<TabIcon
									tab={tab}
									active={tab === "posts"}
									dark={dark}
								/>
								{tab}
							</button>
						),
					)}
				</div>
			</div>

			{/* Grid */}
			<div className="max-w-[935px] mx-auto px-5 py-1">
				<div className="grid grid-cols-3 gap-1">{gridCells}</div>
			</div>
		</div>
	);
}
