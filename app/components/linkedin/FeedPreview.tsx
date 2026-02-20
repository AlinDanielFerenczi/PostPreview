import type { LinkedInPreviewProps } from "./types";
import {
	SAMPLE_POSTS,
	shufflePosts,
	formatNumber,
	type SampleLinkedInPost,
} from "./samplePosts";
import type { JSX } from "react";

/* ------------------------------------------------------------------ */
/*  Reaction icons (LinkedIn uses these emoji-style icons)             */
/* ------------------------------------------------------------------ */
function ReactionIcons({ count, dark }: { count: number; dark: boolean }) {
	return (
		<div className="flex items-center gap-1">
			<div className="flex -space-x-1">
				{/* Like (thumbs up blue) */}
				<span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#378fe9] text-white text-[9px]">
					👍
				</span>
				{/* Celebrate */}
				<span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#44b37f] text-white text-[9px]">
					👏
				</span>
				{/* Love */}
				<span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#e16745] text-white text-[9px]">
					❤️
				</span>
			</div>
			<span
				className={`text-xs ${dark ? "text-[#ffffffb3]" : "text-[#00000099]"}`}
			>
				{formatNumber(count)}
			</span>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Action bar (Like, Comment, Repost, Send)                           */
/* ------------------------------------------------------------------ */
function ActionBar({ dark }: { dark: boolean }) {
	const btnClass = `flex items-center gap-1.5 px-3 py-2.5 rounded-sm text-xs font-semibold transition-colors ${
		dark
			? "text-[#ffffffb3] hover:bg-[#ffffff1a]"
			: "text-[#00000099] hover:bg-[#00000008]"
	}`;

	return (
		<div
			className={`flex items-center justify-around border-t ${dark ? "border-[#ffffff1a]" : "border-[#e0e0e0]"}`}
		>
			<button className={btnClass}>
				<svg
					className="w-5 h-5"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={1.5}
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M6.633 10.25c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V2.75a.75.75 0 01.75-.75 2.25 2.25 0 012.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282m0 0h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904m10.598-9.75H14.25M5.904 18.5c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 9.953 4.167 9.5 5 9.5h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z"
					/>
				</svg>
				Like
			</button>
			<button className={btnClass}>
				<svg
					className="w-5 h-5"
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
				Comment
			</button>
			<button className={btnClass}>
				<svg
					className="w-5 h-5"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={1.5}
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3"
					/>
				</svg>
				Repost
			</button>
			<button className={btnClass}>
				<svg
					className="w-5 h-5"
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
				Send
			</button>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Sample feed post card                                              */
/* ------------------------------------------------------------------ */
function SamplePostCard({
	post,
	dark,
}: {
	post: SampleLinkedInPost;
	dark: boolean;
}) {
	const bg = dark ? "bg-[#1b1f23]" : "bg-white";
	const border = dark ? "border-[#ffffff1a]" : "border-[#e0e0e0]";
	const textPrimary = dark ? "text-[#ffffffe6]" : "text-[#000000e6]";
	const textSecondary = dark ? "text-[#ffffffb3]" : "text-[#00000099]";

	return (
		<div className={`${bg} border ${border} rounded-lg overflow-hidden`}>
			{/* Header */}
			<div className="px-4 pt-3 pb-2">
				<div className="flex items-start gap-2">
					<img
						src={post.authorAvatarUrl}
						alt=""
						className="w-12 h-12 rounded-full shrink-0"
					/>
					<div className="flex-1 min-w-0">
						<p
							className={`text-sm font-semibold ${textPrimary} leading-tight`}
						>
							{post.authorName}
						</p>
						<p
							className={`text-xs ${textSecondary} leading-tight mt-0.5 line-clamp-1`}
						>
							{post.authorHeadline}
						</p>
						<p
							className={`text-xs ${textSecondary} leading-tight mt-0.5`}
						>
							{post.timeAgo} · <span className="inline">🌐</span>
						</p>
					</div>
					<button className={`p-1 ${textSecondary}`}>
						<svg
							className="w-5 h-5"
							fill="currentColor"
							viewBox="0 0 24 24"
						>
							<circle cx="5" cy="12" r="2" />
							<circle cx="12" cy="12" r="2" />
							<circle cx="19" cy="12" r="2" />
						</svg>
					</button>
				</div>
			</div>

			{/* Content */}
			<div
				className={`px-4 pb-2 text-sm ${textPrimary} whitespace-pre-line leading-relaxed`}
			>
				{post.content.length > 200
					? post.content.slice(0, 200) + "..."
					: post.content}
			</div>

			{/* Image */}
			{post.imageUrl && post.postType !== "article" && (
				<div className="w-full">
					<img
						src={post.imageUrl}
						alt=""
						className="w-full object-cover"
						style={{ maxHeight: 350 }}
					/>
				</div>
			)}

			{/* Article card */}
			{post.postType === "article" && post.imageUrl && (
				<div className={`mx-0 border-t border-b ${border}`}>
					<img
						src={post.imageUrl}
						alt=""
						className="w-full object-cover"
						style={{ maxHeight: 250 }}
					/>
					<div
						className={`px-4 py-2 ${dark ? "bg-[#2a2e33]" : "bg-[#f3f2ef]"}`}
					>
						<p
							className={`text-sm font-semibold ${textPrimary} line-clamp-2`}
						>
							{post.articleTitle}
						</p>
						<p className={`text-xs ${textSecondary} mt-0.5`}>
							{post.articleSource}
						</p>
					</div>
				</div>
			)}

			{/* Engagement stats */}
			<div className={`px-4 py-2 flex items-center justify-between`}>
				<ReactionIcons count={post.likes} dark={dark} />
				<div className={`text-xs ${textSecondary} flex gap-2`}>
					<span>{formatNumber(post.comments)} comments</span>
					<span>·</span>
					<span>{formatNumber(post.reposts)} reposts</span>
				</div>
			</div>

			{/* Actions */}
			<ActionBar dark={dark} />
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  User's post card                                                   */
/* ------------------------------------------------------------------ */
function UserPostCard({
	post,
	dark,
}: {
	post: LinkedInPreviewProps["post"];
	dark: boolean;
}) {
	const bg = dark ? "bg-[#1b1f23]" : "bg-white";
	const border = dark ? "border-[#ffffff1a]" : "border-[#e0e0e0]";
	const textPrimary = dark ? "text-[#ffffffe6]" : "text-[#000000e6]";
	const textSecondary = dark ? "text-[#ffffffb3]" : "text-[#00000099]";

	// Highlight ring to identify user's post
	const ring = "ring-2 ring-blue-500 ring-offset-2";
	const ringOffset = dark ? "ring-offset-[#1b1f23]" : "ring-offset-white";

	return (
		<div
			className={`${bg} border ${border} rounded-lg overflow-hidden ${ring} ${ringOffset}`}
		>
			{/* Header */}
			<div className="px-4 pt-3 pb-2">
				<div className="flex items-start gap-2">
					{post.authorAvatarUrl ? (
						<img
							src={post.authorAvatarUrl}
							alt=""
							className="w-12 h-12 rounded-full shrink-0"
						/>
					) : (
						<div
							className={`w-12 h-12 rounded-full shrink-0 flex items-center justify-center text-lg font-bold ${
								dark
									? "bg-[#38434f] text-[#ffffffb3]"
									: "bg-[#e0e0e0] text-[#666]"
							}`}
						>
							{post.authorName.charAt(0).toUpperCase() || "?"}
						</div>
					)}
					<div className="flex-1 min-w-0">
						<p
							className={`text-sm font-semibold ${textPrimary} leading-tight`}
						>
							{post.authorName || "Your Name"}
						</p>
						<p
							className={`text-xs ${textSecondary} leading-tight mt-0.5 line-clamp-1`}
						>
							{post.authorHeadline || "Your headline"}
						</p>
						<p
							className={`text-xs ${textSecondary} leading-tight mt-0.5`}
						>
							Just now · <span className="inline">🌐</span>
						</p>
					</div>
					<button className={`p-1 ${textSecondary}`}>
						<svg
							className="w-5 h-5"
							fill="currentColor"
							viewBox="0 0 24 24"
						>
							<circle cx="5" cy="12" r="2" />
							<circle cx="12" cy="12" r="2" />
							<circle cx="19" cy="12" r="2" />
						</svg>
					</button>
				</div>
			</div>

			{/* Content */}
			{post.content && (
				<div
					className={`px-4 pb-2 text-sm ${textPrimary} whitespace-pre-line leading-relaxed`}
				>
					{post.content}
				</div>
			)}

			{/* Image */}
			{post.imageUrl && post.postType !== "article" && (
				<div className="w-full">
					<img
						src={post.imageUrl}
						alt=""
						className="w-full object-cover"
						style={{ maxHeight: 400 }}
					/>
				</div>
			)}

			{/* Article card */}
			{post.postType === "article" && post.imageUrl && (
				<div className={`mx-0 border-t border-b ${border}`}>
					<img
						src={post.imageUrl}
						alt=""
						className="w-full object-cover"
						style={{ maxHeight: 250 }}
					/>
					<div
						className={`px-4 py-2 ${dark ? "bg-[#2a2e33]" : "bg-[#f3f2ef]"}`}
					>
						<p
							className={`text-sm font-semibold ${textPrimary} line-clamp-2`}
						>
							{post.articleTitle || "Article Title"}
						</p>
						{post.articleSource && (
							<p className={`text-xs ${textSecondary} mt-0.5`}>
								{post.articleSource}
							</p>
						)}
					</div>
				</div>
			)}

			{/* Engagement stats (placeholder) */}
			<div className={`px-4 py-2 flex items-center justify-between`}>
				<ReactionIcons count={0} dark={dark} />
				<div className={`text-xs ${textSecondary} flex gap-2`}>
					<span>0 comments</span>
					<span>·</span>
					<span>0 reposts</span>
				</div>
			</div>

			{/* Actions */}
			<ActionBar dark={dark} />
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Sidebar widgets (desktop only)                                     */
/* ------------------------------------------------------------------ */
function SidebarWidget({ dark }: { dark: boolean }) {
	const bg = dark ? "bg-[#1b1f23]" : "bg-white";
	const border = dark ? "border-[#ffffff1a]" : "border-[#e0e0e0]";
	const textPrimary = dark ? "text-[#ffffffe6]" : "text-[#000000e6]";
	const textSecondary = dark ? "text-[#ffffffb3]" : "text-[#00000099]";

	const newsItems = [
		"AI Regulation Bill Advances in Senate",
		"Tech Layoffs Slow as Hiring Rebounds",
		"Remote Work Debate Continues in 2026",
		"New EU Digital Markets Act Takes Effect",
		"Startup Funding Hits Record in Q1",
	];

	return (
		<div className={`${bg} border ${border} rounded-lg overflow-hidden`}>
			<div className="px-4 pt-3 pb-1 flex items-center justify-between">
				<h3 className={`text-sm font-bold ${textPrimary}`}>
					LinkedIn News
				</h3>
				<svg
					className={`w-4 h-4 ${textSecondary}`}
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={1.5}
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
					/>
				</svg>
			</div>
			<ul className="px-4 pb-3">
				{newsItems.map((item, i) => (
					<li key={i} className="py-1.5">
						<p
							className={`text-xs font-semibold ${textPrimary} leading-tight cursor-pointer hover:underline`}
						>
							{item}
						</p>
						<p className={`text-[11px] ${textSecondary}`}>
							{(i + 1) * 3}h ago · {(i + 2) * 412} readers
						</p>
					</li>
				))}
			</ul>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Compose box (at top of feed)                                       */
/* ------------------------------------------------------------------ */
function ComposeBox({ dark }: { dark: boolean }) {
	const bg = dark ? "bg-[#1b1f23]" : "bg-white";
	const border = dark ? "border-[#ffffff1a]" : "border-[#e0e0e0]";
	const textSecondary = dark ? "text-[#ffffffb3]" : "text-[#00000099]";
	const inputBg = dark
		? "bg-transparent border-[#ffffff33]"
		: "bg-transparent border-[#00000026]";

	return (
		<div className={`${bg} border ${border} rounded-lg px-4 py-3`}>
			<div className="flex items-center gap-3">
				<div
					className={`w-12 h-12 rounded-full shrink-0 ${
						dark ? "bg-[#38434f]" : "bg-[#e0e0e0]"
					}`}
				/>
				<button
					className={`flex-1 text-left text-sm ${textSecondary} border ${inputBg} rounded-full px-4 py-2.5 hover:bg-opacity-5`}
				>
					Start a post
				</button>
			</div>
			<div className="flex items-center justify-around mt-2 pt-1">
				{[
					{ label: "Photo", color: "text-[#378fe9]" },
					{ label: "Video", color: "text-[#5f9b41]" },
					{ label: "Event", color: "text-[#c37d16]" },
					{ label: "Article", color: "text-[#e16745]" },
				].map((item) => (
					<button
						key={item.label}
						className={`flex items-center gap-1.5 px-2 py-1.5 rounded text-xs font-semibold ${textSecondary} hover:bg-opacity-5`}
					>
						<span
							className={`w-2 h-2 rounded-full ${item.color} bg-current`}
						/>
						{item.label}
					</button>
				))}
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Sort bar                                                           */
/* ------------------------------------------------------------------ */
function SortBar({ dark }: { dark: boolean }) {
	const textSecondary = dark ? "text-[#ffffffb3]" : "text-[#00000099]";
	const line = dark ? "bg-[#ffffff33]" : "bg-[#00000026]";

	return (
		<div className="flex items-center gap-2">
			<div className={`flex-1 h-px ${line}`} />
			<span className={`text-xs ${textSecondary} whitespace-nowrap`}>
				Sort by:{" "}
				<button className="font-semibold inline-flex items-center gap-0.5">
					Top
					<svg
						className="w-3 h-3"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						strokeWidth={2}
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M19.5 8.25l-7.5 7.5-7.5-7.5"
						/>
					</svg>
				</button>
			</span>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Main export                                                        */
/* ------------------------------------------------------------------ */
export function FeedPreview({
	post,
	darkMode,
	device,
	shuffleKey,
}: LinkedInPreviewProps) {
	const dark = darkMode;
	const isMobile = device === "mobile";

	const shuffled = shufflePosts(SAMPLE_POSTS, shuffleKey);
	// Pick 4-6 posts around the user's post
	const feedPosts = isMobile ? shuffled.slice(0, 4) : shuffled.slice(0, 5);
	// Deterministic position for user's post
	let seed = shuffleKey;
	seed = (seed * 16807 + 11) % 2147483647;
	const userSlot = seed % (feedPosts.length + 1);

	// Build items
	const items: JSX.Element[] = [];
	let sampleIdx = 0;
	for (let i = 0; i <= feedPosts.length; i++) {
		if (i === userSlot) {
			items.push(<UserPostCard key="user" post={post} dark={dark} />);
		}
		if (sampleIdx < feedPosts.length) {
			const p = feedPosts[sampleIdx];
			items.push(
				<SamplePostCard
					key={`sample-${sampleIdx}`}
					post={p}
					dark={dark}
				/>,
			);
			sampleIdx++;
		}
	}

	const bgColor = dark ? "bg-[#000000]" : "bg-[#f4f2ee]";

	if (isMobile) {
		return (
			<div className={`${bgColor} min-h-[600px] pb-4`}>
				{/* Mobile top bar */}
				<div
					className={`sticky top-0 z-10 px-4 py-2.5 flex items-center justify-between ${
						dark
							? "bg-[#1b1f23] border-b border-[#ffffff1a]"
							: "bg-white border-b border-[#e0e0e0]"
					}`}
				>
					<div className="flex items-center gap-2">
						<div
							className={`w-7 h-7 rounded-full ${
								dark ? "bg-[#38434f]" : "bg-[#e0e0e0]"
							}`}
						/>
						<div
							className={`flex items-center gap-1 px-3 py-1 rounded-sm text-xs ${
								dark
									? "bg-[#38434f] text-[#ffffffb3]"
									: "bg-[#edf3f8] text-[#00000099]"
							}`}
						>
							<svg
								className="w-3.5 h-3.5"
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
					<div className="flex items-center gap-3">
						<svg
							className={`w-5 h-5 ${dark ? "text-[#ffffffb3]" : "text-[#666]"}`}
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

				<div className="px-0 space-y-2 mt-2">
					<div className="px-3">
						<ComposeBox dark={dark} />
					</div>
					<div className="px-3">
						<SortBar dark={dark} />
					</div>
					{items.map((item, i) => (
						<div key={i}>{item}</div>
					))}
				</div>

				{/* Mobile bottom nav */}
				<div
					className={`sticky bottom-0 flex items-center justify-around py-2 ${
						dark
							? "bg-[#1b1f23] border-t border-[#ffffff1a]"
							: "bg-white border-t border-[#e0e0e0]"
					}`}
				>
					{["Home", "Network", "Post", "Notifications", "Jobs"].map(
						(label) => (
							<div
								key={label}
								className={`flex flex-col items-center gap-0.5 text-[10px] ${
									label === "Home"
										? dark
											? "text-white"
											: "text-black"
										: dark
											? "text-[#ffffffb3]"
											: "text-[#00000099]"
								}`}
							>
								<div
									className={`w-6 h-6 rounded ${
										dark ? "bg-[#38434f]" : "bg-[#e0e0e0]"
									}`}
								/>
								{label}
							</div>
						),
					)}
				</div>
			</div>
		);
	}

	// Desktop layout
	return (
		<div className={`${bgColor} min-h-[600px]`}>
			{/* Top nav bar */}
			<div
				className={`px-6 py-1 flex items-center justify-center gap-6 ${
					dark
						? "bg-[#1b1f23] border-b border-[#ffffff1a]"
						: "bg-white border-b border-[#e0e0e0]"
				}`}
			>
				<div className="flex items-center gap-2 max-w-[1128px] w-full">
					{/* LinkedIn logo placeholder */}
					<svg
						className="w-[34px] h-[34px] shrink-0"
						viewBox="0 0 34 34"
						fill="none"
					>
						<rect width="34" height="34" rx="4" fill="#0a66c2" />
						<text
							x="6"
							y="25"
							fill="white"
							fontSize="20"
							fontWeight="bold"
							fontFamily="sans-serif"
						>
							in
						</text>
					</svg>
					{/* Search */}
					<div
						className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm w-64 ${
							dark
								? "bg-[#38434f] text-[#ffffffb3]"
								: "bg-[#edf3f8] text-[#00000099]"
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
					<div className="flex-1" />
					{/* Nav items */}
					{[
						"Home",
						"Network",
						"Jobs",
						"Messaging",
						"Notifications",
					].map((label) => (
						<div
							key={label}
							className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] cursor-pointer ${
								label === "Home"
									? dark
										? "text-white border-b-2 border-white"
										: "text-black border-b-2 border-black"
									: dark
										? "text-[#ffffffb3]"
										: "text-[#00000099]"
							}`}
						>
							<div
								className={`w-6 h-6 rounded ${
									dark ? "bg-[#38434f]" : "bg-[#d0d0d0]"
								}`}
							/>
							{label}
						</div>
					))}
				</div>
			</div>

			{/* Content area */}
			<div className="max-w-[1128px] mx-auto flex gap-6 px-4 py-4">
				{/* Left sidebar */}
				<div className="w-56 shrink-0 hidden lg:block">
					<div
						className={`rounded-lg border overflow-hidden ${
							dark
								? "bg-[#1b1f23] border-[#ffffff1a]"
								: "bg-white border-[#e0e0e0]"
						}`}
					>
						{/* Profile mini card */}
						<div
							className={`h-14 ${dark ? "bg-[#38434f]" : "bg-[#c7dff0]"}`}
						/>
						<div className="px-3 pb-3 -mt-6 text-center">
							<div
								className={`w-16 h-16 rounded-full mx-auto border-2 ${
									dark
										? "bg-[#38434f] border-[#1b1f23]"
										: "bg-[#e0e0e0] border-white"
								}`}
							/>
							<p
								className={`text-sm font-semibold mt-1 ${
									dark
										? "text-[#ffffffe6]"
										: "text-[#000000e6]"
								}`}
							>
								Welcome!
							</p>
							<p
								className={`text-xs ${
									dark
										? "text-[#ffffffb3]"
										: "text-[#00000099]"
								}`}
							>
								Add a photo and headline
							</p>
						</div>
					</div>
				</div>

				{/* Feed */}
				<div className="flex-1 min-w-0 space-y-2">
					<ComposeBox dark={dark} />
					<SortBar dark={dark} />
					{items.map((item, i) => (
						<div key={i}>{item}</div>
					))}
				</div>

				{/* Right sidebar */}
				<div className="w-72 shrink-0 hidden lg:block space-y-2">
					<SidebarWidget dark={dark} />
					<div
						className={`rounded-lg border p-3 text-center text-xs ${
							dark
								? "bg-[#1b1f23] border-[#ffffff1a] text-[#ffffffb3]"
								: "bg-white border-[#e0e0e0] text-[#00000099]"
						}`}
					>
						Ad · Promoted
					</div>
				</div>
			</div>
		</div>
	);
}
