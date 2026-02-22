import { useState, useRef, type JSX } from "react";
import type { Route } from "./+types/linkedin-preview";
import type {
	LinkedInPostData,
	LinkedInDevice,
} from "~/components/linkedin/types";
import { FeedPreview } from "~/components/linkedin/FeedPreview";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "LinkedIn Post Preview | Small Post Previewer" },
		{
			name: "description",
			content: "Preview how your post looks on LinkedIn",
		},
	];
}

const DEVICE_WIDTHS: Record<LinkedInDevice, number> = {
	mobile: 390,
	desktop: 1152,
};

const DEVICE_LABELS: Record<
	LinkedInDevice,
	{ label: string; icon: JSX.Element }
> = {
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
};

const POST_TYPE_LABELS: Record<LinkedInPostData["postType"], string> = {
	text: "Text Only",
	image: "With Image",
	article: "Article Share",
};

export default function LinkedInPreviewPage() {
	const [authorName, setAuthorName] = useState("Jane Doe");
	const [authorHeadline, setAuthorHeadline] = useState(
		"Software Engineer at Acme Corp",
	);
	const [authorAvatarUrl, setAuthorAvatarUrl] = useState("");
	const [content, setContent] = useState(
		"Excited to share that I've just completed a major project! Here's what I learned along the way...\n\n#tech #engineering #growth",
	);
	const [imageUrl, setImageUrl] = useState("");
	const [postType, setPostType] =
		useState<LinkedInPostData["postType"]>("text");
	const [articleTitle, setArticleTitle] = useState("");
	const [articleSource, setArticleSource] = useState("");

	const [darkMode, setDarkMode] = useState(false);
	const [device, setDevice] = useState<LinkedInDevice>("desktop");
	const [shuffleKey, setShuffleKey] = useState(0);

	const fileInputRef = useRef<HTMLInputElement>(null);

	const post: LinkedInPostData = {
		authorName,
		authorHeadline,
		authorAvatarUrl,
		content,
		imageUrl,
		postType,
		articleTitle,
		articleSource,
	};

	const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file) {
			const url = URL.createObjectURL(file);
			setImageUrl(url);
		}
	};

	const previewWidth = DEVICE_WIDTHS[device];
	const contentWarning = content.length > 210;

	return (
		<div
			className="min-h-screen bg-gray-50"
			style={{ fontFamily: "'Inter', sans-serif" }}
		>
			{/* Header */}
			<header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
				<div className="flex items-center gap-3">
					<div className="bg-[#0a66c2] text-white rounded-lg p-1.5">
						<svg
							className="w-5 h-5"
							viewBox="0 0 24 24"
							fill="currentColor"
						>
							<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
						</svg>
					</div>
					<h1 className="text-lg font-semibold text-gray-900">
						LinkedIn Post Preview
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
						{/* Author Name */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Name
							</label>
							<input
								type="text"
								value={authorName}
								onChange={(e) => setAuthorName(e.target.value)}
								placeholder="Your name"
								className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0a66c2] focus:border-transparent"
							/>
						</div>

						{/* Headline */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Headline
							</label>
							<input
								type="text"
								value={authorHeadline}
								onChange={(e) =>
									setAuthorHeadline(e.target.value)
								}
								placeholder="Your professional headline"
								className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0a66c2] focus:border-transparent"
							/>
						</div>

						{/* Avatar URL */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Avatar URL
							</label>
							<input
								type="url"
								value={authorAvatarUrl}
								onChange={(e) =>
									setAuthorAvatarUrl(e.target.value)
								}
								placeholder="Profile photo URL (optional)"
								className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0a66c2] focus:border-transparent"
							/>
						</div>

						{/* Post Type */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Post Type
							</label>
							<div className="flex bg-gray-100 rounded-lg p-1">
								{(
									Object.entries(POST_TYPE_LABELS) as [
										LinkedInPostData["postType"],
										string,
									][]
								).map(([key, label]) => (
									<button
										key={key}
										onClick={() => setPostType(key)}
										className={`flex-1 px-2 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
											postType === key
												? "bg-white text-gray-900 shadow-sm"
												: "text-gray-600 hover:text-gray-900"
										}`}
									>
										{label}
									</button>
								))}
							</div>
						</div>

						{/* Content */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Post Content
							</label>
							<textarea
								value={content}
								onChange={(e) => setContent(e.target.value)}
								placeholder="What do you want to talk about?"
								rows={5}
								className={`w-full rounded-lg border px-3 py-2 text-sm text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-[#0a66c2] focus:border-transparent ${
									contentWarning
										? "border-amber-400"
										: "border-gray-300"
								}`}
							/>
							<p
								className={`text-xs mt-1 ${contentWarning ? "text-amber-600 font-medium" : "text-gray-400"}`}
							>
								{content.length} characters
							</p>
							{contentWarning && (
								<p className="text-xs text-amber-600 mt-0.5">
									Posts over ~210 characters will show a
									"...see more" truncation in the feed.
								</p>
							)}
						</div>

						{/* Image (for image/article types) */}
						{(postType === "image" || postType === "article") && (
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-1">
									{postType === "article"
										? "Article Cover Image"
										: "Image"}
								</label>
								<div className="space-y-2">
									{imageUrl && (
										<div className="relative aspect-video rounded-lg overflow-hidden border border-gray-200">
											<img
												src={imageUrl}
												alt="Preview"
												className="w-full h-full object-cover"
											/>
											<button
												onClick={() => setImageUrl("")}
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
											onChange={handleImageUpload}
											className="hidden"
										/>
									</div>
									<input
										type="url"
										value={imageUrl}
										onChange={(e) =>
											setImageUrl(e.target.value)
										}
										placeholder="Or paste image URL..."
										className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0a66c2] focus:border-transparent"
									/>
								</div>
							</div>
						)}

						{/* Article fields */}
						{postType === "article" && (
							<>
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">
										Article Title
									</label>
									<input
										type="text"
										value={articleTitle}
										onChange={(e) =>
											setArticleTitle(e.target.value)
										}
										placeholder="The title of the linked article"
										className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0a66c2] focus:border-transparent"
									/>
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">
										Article Source
									</label>
									<input
										type="text"
										value={articleSource}
										onChange={(e) =>
											setArticleSource(e.target.value)
										}
										placeholder="e.g. medium.com"
										className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0a66c2] focus:border-transparent"
									/>
								</div>
							</>
						)}
					</div>
				</aside>

				{/* Main Content */}
				<main className="flex-1 min-w-0 p-5">
					{/* Controls Bar */}
					<div className="flex flex-wrap items-center justify-between gap-4 mb-5">
						<h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
							Feed Preview
						</h2>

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
										LinkedInDevice,
										{
											label: string;
											icon: JSX.Element;
										},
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
								fontFamily:
									"'-apple-system', 'system-ui', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', sans-serif",
								minHeight: 500,
							}}
						>
							<FeedPreview
								post={post}
								darkMode={darkMode}
								device={device}
								shuffleKey={shuffleKey}
							/>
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
