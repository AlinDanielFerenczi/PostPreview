import type { XPreviewProps } from "./types";
import {
	SAMPLE_TWEETS,
	shuffleTweets,
	formatCount,
	type SampleTweet,
} from "./sampleData";
import type { JSX } from "react";

/* ------------------------------------------------------------------ */
/*  Verified badge                                                     */
/* ------------------------------------------------------------------ */
function VerifiedBadge() {
	return (
		<svg
			className="w-4 h-4 text-[#1d9bf0] inline-block ml-0.5"
			viewBox="0 0 22 22"
			fill="currentColor"
		>
			<path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.69-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.636.433 1.221.878 1.69.47.446 1.055.752 1.69.883.635.13 1.294.083 1.902-.143.271.586.702 1.084 1.24 1.438.54.354 1.167.551 1.813.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.225 1.26.276 1.897.142.636-.132 1.22-.437 1.687-.878.447-.47.753-1.058.884-1.693.132-.636.083-1.297-.14-1.903.584-.272 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z" />
		</svg>
	);
}

/* ------------------------------------------------------------------ */
/*  Action bar (Reply, Retweet, Like, Views, Share/Bookmark)           */
/* ------------------------------------------------------------------ */
function TweetActions({
	replies,
	retweets,
	likes,
	views,
	dark,
}: {
	replies: number;
	retweets: number;
	likes: number;
	views: number;
	dark: boolean;
}) {
	const iconClass = `w-[18px] h-[18px]`;
	const textSecondary = dark ? "text-[#71767b]" : "text-[#536471]";

	return (
		<div className="flex items-center justify-between mt-3 max-w-md">
			{/* Reply */}
			<button
				className={`flex items-center gap-1 group ${textSecondary}`}
			>
				<div className="p-1.5 rounded-full group-hover:bg-[#1d9bf01a] group-hover:text-[#1d9bf0] transition-colors">
					<svg
						className={iconClass}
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
				</div>
				<span className="text-[13px] group-hover:text-[#1d9bf0]">
					{formatCount(replies)}
				</span>
			</button>

			{/* Retweet */}
			<button
				className={`flex items-center gap-1 group ${textSecondary}`}
			>
				<div className="p-1.5 rounded-full group-hover:bg-[#00ba7c1a] group-hover:text-[#00ba7c] transition-colors">
					<svg
						className={iconClass}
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
				</div>
				<span className="text-[13px] group-hover:text-[#00ba7c]">
					{formatCount(retweets)}
				</span>
			</button>

			{/* Like */}
			<button
				className={`flex items-center gap-1 group ${textSecondary}`}
			>
				<div className="p-1.5 rounded-full group-hover:bg-[#f918801a] group-hover:text-[#f91880] transition-colors">
					<svg
						className={iconClass}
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
				<span className="text-[13px] group-hover:text-[#f91880]">
					{formatCount(likes)}
				</span>
			</button>

			{/* Views */}
			<button
				className={`flex items-center gap-1 group ${textSecondary}`}
			>
				<div className="p-1.5 rounded-full group-hover:bg-[#1d9bf01a] group-hover:text-[#1d9bf0] transition-colors">
					<svg
						className={iconClass}
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						strokeWidth={1.5}
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
						/>
					</svg>
				</div>
				<span className="text-[13px] group-hover:text-[#1d9bf0]">
					{formatCount(views)}
				</span>
			</button>

			{/* Bookmark + Share */}
			<div className="flex items-center gap-0">
				<button
					className={`p-1.5 rounded-full hover:bg-[#1d9bf01a] hover:text-[#1d9bf0] transition-colors ${textSecondary}`}
				>
					<svg
						className={iconClass}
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
				</button>
				<button
					className={`p-1.5 rounded-full hover:bg-[#1d9bf01a] hover:text-[#1d9bf0] transition-colors ${textSecondary}`}
				>
					<svg
						className={iconClass}
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						strokeWidth={1.5}
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
						/>
					</svg>
				</button>
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Sample tweet card                                                  */
/* ------------------------------------------------------------------ */
function SampleTweetCard({
	tweet,
	dark,
}: {
	tweet: SampleTweet;
	dark: boolean;
}) {
	const textPrimary = dark ? "text-[#e7e9ea]" : "text-[#0f1419]";
	const textSecondary = dark ? "text-[#71767b]" : "text-[#536471]";
	const border = dark ? "border-[#2f3336]" : "border-[#eff3f4]";

	return (
		<div
			className={`px-4 py-3 border-b ${border} hover:bg-opacity-5 transition-colors`}
		>
			<div className="flex gap-3">
				<img
					src={tweet.avatarUrl}
					alt=""
					className="w-10 h-10 rounded-full shrink-0"
				/>
				<div className="flex-1 min-w-0">
					{/* Header */}
					<div className="flex items-center gap-1 flex-wrap">
						<span
							className={`text-[15px] font-bold ${textPrimary} truncate`}
						>
							{tweet.displayName}
						</span>
						{tweet.isVerified && <VerifiedBadge />}
						<span
							className={`text-[15px] ${textSecondary} truncate`}
						>
							{tweet.handle}
						</span>
						<span className={textSecondary}>·</span>
						<span className={`text-[15px] ${textSecondary}`}>
							{tweet.timeAgo}
						</span>
					</div>

					{/* Content */}
					<div
						className={`text-[15px] ${textPrimary} leading-5 mt-0.5 whitespace-pre-line`}
					>
						{tweet.content}
					</div>

					{/* Image */}
					{tweet.imageUrl && tweet.postType === "image" && (
						<div
							className={`mt-3 rounded-2xl overflow-hidden border ${border}`}
						>
							<img
								src={tweet.imageUrl}
								alt=""
								className="w-full object-cover"
								style={{ maxHeight: 300 }}
							/>
						</div>
					)}

					{/* Quoted tweet */}
					{tweet.postType === "quote" && tweet.quotedContent && (
						<div
							className={`mt-3 rounded-2xl border ${border} p-3`}
						>
							<div className="flex items-center gap-1">
								<span
									className={`text-[13px] font-bold ${textPrimary}`}
								>
									{tweet.quotedHandle}
								</span>
							</div>
							<p
								className={`text-[14px] ${textPrimary} mt-1 leading-5`}
							>
								{tweet.quotedContent}
							</p>
						</div>
					)}

					{/* Actions */}
					<TweetActions
						replies={tweet.replies}
						retweets={tweet.retweets}
						likes={tweet.likes}
						views={tweet.views}
						dark={dark}
					/>
				</div>
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  User's tweet card (with highlight ring)                            */
/* ------------------------------------------------------------------ */
function UserTweetCard({
	post,
	dark,
}: {
	post: XPreviewProps["post"];
	dark: boolean;
}) {
	const textPrimary = dark ? "text-[#e7e9ea]" : "text-[#0f1419]";
	const textSecondary = dark ? "text-[#71767b]" : "text-[#536471]";
	const border = dark ? "border-[#2f3336]" : "border-[#eff3f4]";

	const ring = "ring-2 ring-blue-500 ring-offset-2";
	const ringOffset = dark ? "ring-offset-[#000]" : "ring-offset-white";

	return (
		<div
			className={`px-4 py-3 border-b ${border} ${ring} ${ringOffset} rounded-lg mx-1 my-1`}
		>
			<div className="flex gap-3">
				{post.avatarUrl ? (
					<img
						src={post.avatarUrl}
						alt=""
						className="w-10 h-10 rounded-full shrink-0"
					/>
				) : (
					<div
						className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center text-sm font-bold ${
							dark
								? "bg-[#333639] text-[#71767b]"
								: "bg-[#eff3f4] text-[#536471]"
						}`}
					>
						{post.displayName.charAt(0).toUpperCase() || "?"}
					</div>
				)}
				<div className="flex-1 min-w-0">
					{/* Header */}
					<div className="flex items-center gap-1 flex-wrap">
						<span
							className={`text-[15px] font-bold ${textPrimary} truncate`}
						>
							{post.displayName || "Your Name"}
						</span>
						<span
							className={`text-[15px] ${textSecondary} truncate`}
						>
							{post.handle ? `@${post.handle}` : "@yourhandle"}
						</span>
						<span className={textSecondary}>·</span>
						<span className={`text-[15px] ${textSecondary}`}>
							now
						</span>
					</div>

					{/* Content */}
					{post.content && (
						<div
							className={`text-[15px] ${textPrimary} leading-5 mt-0.5 whitespace-pre-line`}
						>
							{post.content}
						</div>
					)}

					{/* Image */}
					{post.imageUrl && post.postType !== "quote" && (
						<div
							className={`mt-3 rounded-2xl overflow-hidden border ${border}`}
						>
							<img
								src={post.imageUrl}
								alt=""
								className="w-full object-cover"
								style={{ maxHeight: 300 }}
							/>
						</div>
					)}

					{/* Quoted tweet */}
					{post.postType === "quote" && post.quotedContent && (
						<div
							className={`mt-3 rounded-2xl border ${border} p-3`}
						>
							<div className="flex items-center gap-1">
								<span
									className={`text-[13px] font-bold ${textPrimary}`}
								>
									{post.quotedHandle || "@quoted"}
								</span>
							</div>
							<p
								className={`text-[14px] ${textPrimary} mt-1 leading-5`}
							>
								{post.quotedContent}
							</p>
						</div>
					)}

					{/* Actions (zeroed for user preview) */}
					<TweetActions
						replies={0}
						retweets={0}
						likes={0}
						views={0}
						dark={dark}
					/>
				</div>
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Sidebar — "What's happening" + "Who to follow" (desktop)          */
/* ------------------------------------------------------------------ */
function TrendingSidebar({ dark }: { dark: boolean }) {
	const bg = dark ? "bg-[#16181c]" : "bg-[#f7f9f9]";
	const textPrimary = dark ? "text-[#e7e9ea]" : "text-[#0f1419]";
	const textSecondary = dark ? "text-[#71767b]" : "text-[#536471]";
	const border = dark ? "border-[#2f3336]" : "border-[#eff3f4]";

	const trends = [
		{
			category: "Technology · Trending",
			name: "#BuildInPublic",
			posts: "24.5K posts",
		},
		{
			category: "Business · Trending",
			name: "Series B",
			posts: "8.2K posts",
		},
		{
			category: "Trending in Tech",
			name: "TypeScript",
			posts: "41K posts",
		},
		{
			category: "Science · Trending",
			name: "#ClimateAction",
			posts: "15.3K posts",
		},
		{
			category: "Gaming · Trending",
			name: "Game Awards",
			posts: "52K posts",
		},
	];

	return (
		<div className={`${bg} rounded-2xl overflow-hidden border ${border}`}>
			<h3
				className={`text-xl font-extrabold ${textPrimary} px-4 pt-3 pb-2`}
			>
				What&apos;s happening
			</h3>
			{trends.map((t, i) => (
				<div
					key={i}
					className={`px-4 py-3 hover:bg-opacity-5 transition-colors cursor-pointer ${
						i < trends.length - 1 ? "" : ""
					}`}
				>
					<p className={`text-[13px] ${textSecondary} leading-none`}>
						{t.category}
					</p>
					<p
						className={`text-[15px] font-bold ${textPrimary} leading-tight mt-0.5`}
					>
						{t.name}
					</p>
					<p
						className={`text-[13px] ${textSecondary} leading-none mt-1`}
					>
						{t.posts}
					</p>
				</div>
			))}
			<div
				className={`px-4 py-3 text-[15px] text-[#1d9bf0] cursor-pointer hover:bg-opacity-5`}
			>
				Show more
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Tab bar (For you / Following)                                      */
/* ------------------------------------------------------------------ */
function TabBar({ dark }: { dark: boolean }) {
	const border = dark ? "border-[#2f3336]" : "border-[#eff3f4]";
	const textPrimary = dark ? "text-[#e7e9ea]" : "text-[#0f1419]";
	const textSecondary = dark ? "text-[#71767b]" : "text-[#536471]";

	return (
		<div className={`flex border-b ${border}`}>
			<button
				className={`flex-1 py-4 text-[15px] font-bold ${textPrimary} relative hover:bg-opacity-5 transition-colors`}
			>
				For you
				<div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 rounded-full bg-[#1d9bf0]" />
			</button>
			<button
				className={`flex-1 py-4 text-[15px] font-semibold ${textSecondary} hover:bg-opacity-5 transition-colors`}
			>
				Following
			</button>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Top nav / header                                                   */
/* ------------------------------------------------------------------ */
function XNavHeader({ dark, isMobile }: { dark: boolean; isMobile: boolean }) {
	const border = dark ? "border-[#2f3336]" : "border-[#eff3f4]";
	const bg = dark ? "bg-[#000000cc]" : "bg-[#ffffffcc]";

	if (isMobile) {
		return (
			<div
				className={`${bg} backdrop-blur-md sticky top-0 z-10 border-b ${border}`}
			>
				<div className="flex items-center justify-between px-4 py-2">
					<div
						className={`w-8 h-8 rounded-full ${dark ? "bg-[#333]" : "bg-[#e4e4e4]"}`}
					/>
					{/* X logo */}
					<svg
						className={`w-7 h-7 ${dark ? "text-white" : "text-black"}`}
						viewBox="0 0 24 24"
						fill="currentColor"
					>
						<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
					</svg>
					<svg
						className={`w-6 h-6 ${dark ? "text-white" : "text-black"}`}
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						strokeWidth={2}
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.241-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 010-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"
						/>
					</svg>
				</div>
				<TabBar dark={dark} />
			</div>
		);
	}

	return <TabBar dark={dark} />;
}

/* ------------------------------------------------------------------ */
/*  Desktop left sidebar nav                                           */
/* ------------------------------------------------------------------ */
function DesktopSideNav({ dark }: { dark: boolean }) {
	const textPrimary = dark ? "text-[#e7e9ea]" : "text-[#0f1419]";

	const navItems = [
		{ label: "Home", active: true },
		{ label: "Explore", active: false },
		{ label: "Notifications", active: false },
		{ label: "Messages", active: false },
		{ label: "Grok", active: false },
		{ label: "Communities", active: false },
		{ label: "Premium", active: false },
		{ label: "Profile", active: false },
		{ label: "More", active: false },
	];

	return (
		<div className="w-17 xl:w-68.75 shrink-0 flex flex-col items-end xl:items-start px-2 py-3">
			{/* X Logo */}
			<div className="p-3 mb-1">
				<svg
					className={`w-7 h-7 ${dark ? "text-white" : "text-black"}`}
					viewBox="0 0 24 24"
					fill="currentColor"
				>
					<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
				</svg>
			</div>

			{navItems.map((item) => (
				<button
					key={item.label}
					className={`flex items-center gap-5 px-3 py-3 rounded-full transition-colors hover:bg-opacity-10 ${
						dark ? "hover:bg-[#e7e9ea1a]" : "hover:bg-[#0f14190a]"
					} w-full xl:w-auto`}
				>
					<div
						className={`w-6.5 h-6.5 rounded-full ${
							item.active
								? dark
									? "bg-white"
									: "bg-black"
								: dark
									? "bg-[#333639]"
									: "bg-[#cfd9de]"
						}`}
					/>
					<span
						className={`text-xl hidden xl:inline ${
							item.active
								? `font-bold ${textPrimary}`
								: `${dark ? "text-[#e7e9ea]" : "text-[#0f1419]"}`
						}`}
					>
						{item.label}
					</span>
				</button>
			))}

			{/* Post button */}
			<button className="mt-4 w-full bg-[#1d9bf0] text-white rounded-full py-3 text-[17px] font-bold hover:bg-[#1a8cd8] transition-colors hidden xl:block">
				Post
			</button>
			<button className="mt-4 p-3 bg-[#1d9bf0] text-white rounded-full hover:bg-[#1a8cd8] transition-colors xl:hidden">
				<svg
					className="w-6 h-6"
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
			</button>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Mobile bottom nav                                                  */
/* ------------------------------------------------------------------ */
function MobileBottomNav({ dark }: { dark: boolean }) {
	const bg = dark ? "bg-[#000000cc]" : "bg-[#ffffffcc]";
	const border = dark ? "border-[#2f3336]" : "border-[#eff3f4]";
	const iconColor = dark ? "text-[#e7e9ea]" : "text-[#0f1419]";

	return (
		<div
			className={`${bg} backdrop-blur-md border-t ${border} flex items-center justify-around py-2`}
		>
			{/* Home (active) */}
			<button className={`p-2 ${iconColor}`}>
				<svg
					className="w-6 h-6"
					viewBox="0 0 24 24"
					fill="currentColor"
				>
					<path d="M21.591 7.146L12.52 1.157c-.316-.21-.724-.21-1.04 0l-9.071 5.99c-.26.173-.409.456-.409.757v13.183c0 .502.418.913.929.913h5.953a.929.929 0 00.929-.913V14.63h3.178v6.457c0 .502.418.913.929.913h5.953c.511 0 .929-.411.929-.913V7.903c0-.301-.149-.584-.409-.757z" />
				</svg>
			</button>
			{/* Search */}
			<button className={`p-2 ${iconColor}`}>
				<svg
					className="w-6 h-6"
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
			</button>
			{/* Grok */}
			<button className={`p-2 ${iconColor}`}>
				<svg
					className="w-6 h-6"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={1.5}
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
					/>
				</svg>
			</button>
			{/* Notifications */}
			<button className={`p-2 ${iconColor}`}>
				<svg
					className="w-6 h-6"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={2}
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
					/>
				</svg>
			</button>
			{/* DMs */}
			<button className={`p-2 ${iconColor}`}>
				<svg
					className="w-6 h-6"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={2}
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
					/>
				</svg>
			</button>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  Compose tweet widget                                               */
/* ------------------------------------------------------------------ */
function ComposeWidget({ dark }: { dark: boolean }) {
	const border = dark ? "border-[#2f3336]" : "border-[#eff3f4]";
	const textSecondary = dark ? "text-[#71767b]" : "text-[#536471]";

	return (
		<div className={`px-4 py-3 border-b ${border}`}>
			<div className="flex gap-3">
				<div
					className={`w-10 h-10 rounded-full shrink-0 ${dark ? "bg-[#333639]" : "bg-[#eff3f4]"}`}
				/>
				<div className="flex-1">
					<p className={`text-xl ${textSecondary} py-2`}>
						What is happening?!
					</p>
					<div
						className={`flex items-center justify-between pt-3 border-t ${border}`}
					>
						<div className="flex items-center gap-1">
							{[1, 2, 3, 4, 5].map((i) => (
								<button
									key={i}
									className="p-2 rounded-full text-[#1d9bf0] hover:bg-[#1d9bf01a] transition-colors"
								>
									<div className="w-5 h-5 rounded-full bg-current opacity-60" />
								</button>
							))}
						</div>
						<button className="bg-[#1d9bf0] text-white rounded-full px-4 py-1.5 text-[15px] font-bold opacity-50">
							Post
						</button>
					</div>
				</div>
			</div>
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
}: XPreviewProps) {
	const dark = darkMode;
	const isMobile = device === "mobile";

	const shuffled = shuffleTweets(SAMPLE_TWEETS, shuffleKey);
	const feedTweets = isMobile ? shuffled.slice(0, 5) : shuffled.slice(0, 7);

	// Deterministic position for user's tweet
	let seed = shuffleKey;
	seed = (seed * 16807 + 11) % 2147483647;
	const userSlot = seed % (feedTweets.length + 1);

	// Build items
	const items: JSX.Element[] = [];
	let sampleIdx = 0;
	for (let i = 0; i <= feedTweets.length; i++) {
		if (i === userSlot) {
			items.push(<UserTweetCard key="user" post={post} dark={dark} />);
		}
		if (sampleIdx < feedTweets.length) {
			items.push(
				<SampleTweetCard
					key={`sample-${sampleIdx}`}
					tweet={feedTweets[sampleIdx]}
					dark={dark}
				/>,
			);
			sampleIdx++;
		}
	}
	if (userSlot >= feedTweets.length + 1) {
		items.push(<UserTweetCard key="user" post={post} dark={dark} />);
	}

	const bgColor = dark ? "bg-black" : "bg-white";

	/* -- MOBILE -- */
	if (isMobile) {
		return (
			<div className={`${bgColor} min-h-175 flex flex-col`}>
				<XNavHeader dark={dark} isMobile />
				<div className="flex-1">{items}</div>
				{/* Floating compose button */}
				<div className="sticky bottom-16 flex justify-end pr-4 pb-2">
					<button className="w-14 h-14 bg-[#1d9bf0] rounded-full flex items-center justify-center shadow-lg hover:bg-[#1a8cd8] transition-colors">
						<svg
							className="w-6 h-6 text-white"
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
					</button>
				</div>
				<MobileBottomNav dark={dark} />
			</div>
		);
	}

	/* -- DESKTOP -- */
	return (
		<div className={`${bgColor} min-h-175 flex`}>
			{/* Left nav */}
			<DesktopSideNav dark={dark} />

			{/* Main feed column */}
			<div
				className={`flex-1 min-w-0 border-x ${dark ? "border-[#2f3336]" : "border-[#eff3f4]"} max-w-150`}
			>
				<XNavHeader dark={dark} isMobile={false} />
				<ComposeWidget dark={dark} />
				{items}
			</div>

			{/* Right sidebar */}
			<div className="hidden lg:block w-87.5 shrink-0 pl-7 pt-3 pr-5 space-y-4">
				{/* Search bar */}
				<div
					className={`flex items-center gap-3 px-4 py-2.5 rounded-full ${
						dark ? "bg-[#202327]" : "bg-[#eff3f4]"
					}`}
				>
					<svg
						className={`w-5 h-5 ${dark ? "text-[#71767b]" : "text-[#536471]"}`}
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
					<span
						className={`text-[15px] ${dark ? "text-[#71767b]" : "text-[#536471]"}`}
					>
						Search
					</span>
				</div>
				<TrendingSidebar dark={dark} />
			</div>
		</div>
	);
}
