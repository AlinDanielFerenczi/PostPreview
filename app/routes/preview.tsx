import { useState, useRef, type JSX } from "react";
import type { Route } from "./+types/preview";
import type {
	PostData,
	DeviceMode,
	PreviewTab,
} from "~/components/youtube/types";
import { ChannelPreview } from "~/components/youtube/ChannelPreview";
import { SearchPreview } from "~/components/youtube/SearchPreview";
import { RecommendedPreview } from "~/components/youtube/RecommendedPreview";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "YouTube Post Preview | Small Post Previewer" },
		{
			name: "description",
			content: "Preview how your video post looks on YouTube",
		},
	];
}

const DEVICE_WIDTHS: Record<DeviceMode, number> = {
	mobile: 390,
	desktop: 1152,
	tv: 1920,
};

const TAB_LABELS: Record<PreviewTab, string> = {
	channel: "Home Page",
	search: "Search Results",
	recommended: "Recommended",
};

const DEVICE_LABELS: Record<DeviceMode, { label: string; icon: JSX.Element }> =
	{
		mobile: {
			label: "Mobile",
			icon: (
				<svg
					className="w-4 h-4"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={1.5}
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
					/>
				</svg>
			),
		},
		desktop: {
			label: "Desktop",
			icon: (
				<svg
					className="w-4 h-4"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={1.5}
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25z"
					/>
				</svg>
			),
		},
		tv: {
			label: "TV",
			icon: (
				<svg
					className="w-4 h-4"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={1.5}
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z"
					/>
				</svg>
			),
		},
	};

export default function PreviewPage() {
	const [title, setTitle] = useState(
		"My Amazing Video Title That Could Be Quite Long",
	);
	const [description, setDescription] = useState(
		"This is the description of my video. It explains what the video is about and provides additional context for viewers.",
	);
	const [thumbnailUrl, setThumbnailUrl] = useState("");
	const [channelName, setChannelName] = useState("My Channel");
	const [channelAvatarUrl, setChannelAvatarUrl] = useState("");
	const [duration, setDuration] = useState("10:30");
	const [darkMode, setDarkMode] = useState(false);
	const [device, setDevice] = useState<DeviceMode>("desktop");
	const [activeTab, setActiveTab] = useState<PreviewTab>("channel");
	const [shuffleKey, setShuffleKey] = useState(0);

	const fileInputRef = useRef<HTMLInputElement>(null);

	const post: PostData = {
		title,
		description,
		thumbnailUrl,
		channelName,
		channelAvatarUrl,
		duration,
	};

	const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file) {
			const url = URL.createObjectURL(file);
			setThumbnailUrl(url);
		}
	};

	const previewWidth = DEVICE_WIDTHS[device];

	return (
		<div
			className="min-h-screen bg-gray-50"
			style={{ fontFamily: "'Inter', sans-serif" }}
		>
			{/* Header */}
			<header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
				<div className="flex items-center gap-3">
					{/* YouTube-style play icon */}
					<div className="bg-red-600 text-white rounded-lg p-1.5">
						<svg
							className="w-5 h-5"
							viewBox="0 0 24 24"
							fill="currentColor"
						>
							<path d="M8 5v14l11-7z" />
						</svg>
					</div>
					<h1 className="text-lg font-semibold text-gray-900">
						Post Preview
					</h1>
				</div>
				<a
					href="/"
					className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
				>
					&larr; Back to Home
				</a>
			</header>

			<div className="flex flex-col lg:flex-row">
				{/* Sidebar - Input Form */}
				<aside className="w-full lg:w-80 xl:w-96 bg-white border-b lg:border-b-0 lg:border-r border-gray-200 p-5 shrink-0">
					<h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
						Post Details
					</h2>

					<div className="space-y-4">
						{/* Title */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Title
							</label>
							<input
								type="text"
								value={title}
								onChange={(e) => setTitle(e.target.value)}
								placeholder="Enter video title..."
								className={`w-full rounded-lg border px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent ${
									title.length > 70
										? "border-amber-400"
										: "border-gray-300"
								}`}
								maxLength={100}
							/>
							<p
								className={`text-xs mt-1 ${title.length > 70 ? "text-amber-600 font-medium" : "text-gray-400"}`}
							>
								{title.length}/100
							</p>
							{title.length > 70 && (
								<p className="text-xs text-amber-600 mt-0.5">
									Titles longer than 70 characters may be
									truncated in search results.
								</p>
							)}
						</div>

						{/* Description */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Description
							</label>
							<textarea
								value={description}
								onChange={(e) => setDescription(e.target.value)}
								placeholder="Enter video description..."
								rows={3}
								className={`w-full rounded-lg border px-3 py-2 text-sm text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent ${
									description.length > 150
										? "border-amber-400"
										: "border-gray-300"
								}`}
							/>
							{description.length > 150 && (
								<p className="text-xs text-amber-600 font-medium mt-1">
									Descriptions longer than 150 characters will
									be truncated in search results.
								</p>
							)}
						</div>

						{/* Thumbnail */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Thumbnail
							</label>
							<div className="space-y-2">
								{thumbnailUrl && (
									<div className="relative aspect-video rounded-lg overflow-hidden border border-gray-200">
										<img
											src={thumbnailUrl}
											alt="Thumbnail preview"
											className="w-full h-full object-cover"
										/>
										<button
											onClick={() => setThumbnailUrl("")}
											className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-1 hover:bg-black/80"
										>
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
													d="M6 18L18 6M6 6l12 12"
												/>
											</svg>
										</button>
									</div>
								)}
								<div className="flex gap-2">
									<button
										onClick={() =>
											fileInputRef.current?.click()
										}
										className="flex-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg px-3 py-2 transition-colors cursor-pointer"
									>
										Upload Image
									</button>
									<input
										ref={fileInputRef}
										type="file"
										accept="image/*"
										onChange={handleThumbnailUpload}
										className="hidden"
									/>
								</div>
								<input
									type="url"
									value={thumbnailUrl}
									onChange={(e) =>
										setThumbnailUrl(e.target.value)
									}
									placeholder="Or paste image URL..."
									className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
								/>
							</div>
						</div>

						{/* Channel Name */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Channel Name
							</label>
							<input
								type="text"
								value={channelName}
								onChange={(e) => setChannelName(e.target.value)}
								placeholder="Channel name"
								className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
							/>
						</div>

						{/* Channel Avatar */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Channel Avatar URL
							</label>
							<input
								type="url"
								value={channelAvatarUrl}
								onChange={(e) =>
									setChannelAvatarUrl(e.target.value)
								}
								placeholder="Avatar image URL (optional)"
								className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
							/>
						</div>

						{/* Duration */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Duration
							</label>
							<input
								type="text"
								value={duration}
								onChange={(e) => setDuration(e.target.value)}
								placeholder="e.g. 10:30"
								className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
							/>
						</div>
					</div>
				</aside>

				{/* Main Content */}
				<main className="flex-1 min-w-0 p-5">
					{/* Controls Bar */}
					<div className="flex flex-wrap items-center justify-between gap-4 mb-5">
						{/* Preview Tabs */}
						<div className="flex bg-gray-100 rounded-lg p-1">
							{(
								Object.entries(TAB_LABELS) as [
									PreviewTab,
									string,
								][]
							).map(([key, label]) => (
								<button
									key={key}
									onClick={() => setActiveTab(key)}
									className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
										activeTab === key
											? "bg-white text-gray-900 shadow-sm"
											: "text-gray-600 hover:text-gray-900"
									}`}
								>
									{label}
								</button>
							))}
						</div>

						<div className="flex items-center gap-4">
							{/* Shuffle Button */}
							<button
								onClick={() => setShuffleKey((k) => k + 1)}
								className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors cursor-pointer"
								title="Shuffle positions"
							>
								<svg
									className="w-4 h-4"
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
								<span className="hidden sm:inline">
									Shuffle
								</span>
							</button>

							{/* Dark/Light Toggle */}
							<div className="flex items-center gap-2">
								<svg
									className="w-4 h-4 text-amber-500"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
								</svg>
								<button
									onClick={() => setDarkMode(!darkMode)}
									className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
										darkMode
											? "bg-indigo-600"
											: "bg-gray-300"
									}`}
									role="switch"
									aria-checked={darkMode}
									aria-label="Toggle dark mode"
								>
									<span
										className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
											darkMode
												? "translate-x-6"
												: "translate-x-1"
										}`}
									/>
								</button>
								<svg
									className="w-4 h-4 text-indigo-400"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										fillRule="evenodd"
										d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z"
										clipRule="evenodd"
									/>
								</svg>
							</div>

							{/* Device Selector */}
							<div className="flex bg-gray-100 rounded-lg p-1">
								{(
									Object.entries(DEVICE_LABELS) as [
										DeviceMode,
										{ label: string; icon: JSX.Element },
									][]
								).map(([key, { label, icon }]) => (
									<button
										key={key}
										onClick={() => setDevice(key)}
										className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
											device === key
												? "bg-white text-gray-900 shadow-sm"
												: "text-gray-600 hover:text-gray-900"
										}`}
									>
										{icon}
										<span className="hidden sm:inline">
											{label}
										</span>
									</button>
								))}
							</div>
						</div>
					</div>

					{/* Preview Container */}
					<div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
						<div
							style={{
								width: `${previewWidth}px`,
								fontFamily: "'Roboto', sans-serif",
								minHeight: 400,
							}}
							className={`transition-colors duration-200 ${
								darkMode ? "bg-[#0f0f0f]" : "bg-[#f9f9f9]"
							}`}
						>
							{activeTab === "channel" && (
								<ChannelPreview
									post={post}
									darkMode={darkMode}
									device={device}
									shuffleKey={shuffleKey}
								/>
							)}
							{activeTab === "search" && (
								<SearchPreview
									post={post}
									darkMode={darkMode}
									device={device}
									shuffleKey={shuffleKey}
								/>
							)}
							{activeTab === "recommended" && (
								<RecommendedPreview
									post={post}
									darkMode={darkMode}
									device={device}
									shuffleKey={shuffleKey}
								/>
							)}
						</div>
					</div>

					{/* Device width indicator */}
					<p className="text-xs text-gray-400 text-center mt-2">
						Preview width: {previewWidth}px
					</p>
				</main>
			</div>

			<footer className="w-full text-center py-3 text-xs text-gray-400 border-t border-gray-200">
				Made with &lt;3 by{" "}
				<a
					href="https://venture-chain.com"
					target="_blank"
					rel="noopener noreferrer"
					className="text-gray-500 hover:text-gray-700 underline transition-colors"
				>
					Venture Chain
				</a>
			</footer>
		</div>
	);
}
