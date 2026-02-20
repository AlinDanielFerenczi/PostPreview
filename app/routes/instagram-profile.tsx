import { useState, useRef, useCallback, type JSX } from "react";
import type { Route } from "./+types/instagram-profile";
import type {
	InstagramPostData,
	InstagramDevice,
	InstagramProfileData,
	ColorTheme,
} from "~/components/instagram/types";
import { COLOR_THEMES } from "~/components/instagram/sampleData";
import { ProfilePreview } from "~/components/instagram/ProfilePreview";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Instagram Profile Preview" },
		{
			name: "description",
			content: "Preview how your Instagram profile page looks",
		},
	];
}

const DEVICE_WIDTHS: Record<InstagramDevice, number> = {
	mobile: 390,
	desktop: 935,
};

const DEVICE_LABELS: Record<
	InstagramDevice,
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

const DEFAULT_CUSTOM_COLORS = [
	"#e8956a",
	"#5b9bd5",
	"#6b9b6a",
	"#9b8ec4",
	"#f4b8c1",
	"#a08060",
	"#ff6b9d",
	"#888888",
	"#f9ca24",
	"#0984e3",
	"#e17055",
	"#6c5ce7",
];

export default function InstagramProfilePage() {
	// Post data
	const [username, setUsername] = useState("your.username");
	const [avatarUrl, setAvatarUrl] = useState("");
	const [imageUrl, setImageUrl] = useState("");
	const [caption, setCaption] = useState(
		"Living for these moments ✨ #photography #life",
	);
	const [reelThumbnailUrl, setReelThumbnailUrl] = useState("");
	const [reelDuration, setReelDuration] = useState("0:30");

	// Profile data
	const [displayName, setDisplayName] = useState("Your Name");
	const [bio, setBio] = useState(
		"Creative | Explorer | Dreamer\n📍 Somewhere beautiful",
	);
	const [website, setWebsite] = useState("yourwebsite.com");
	const [postsCount, setPostsCount] = useState(48);
	const [followersCount, setFollowersCount] = useState(1250);
	const [followingCount, setFollowingCount] = useState(520);
	const [isVerified, setIsVerified] = useState(false);
	const [highlights, setHighlights] = useState("Travel, Food, Fitness");

	// Preview controls
	const [darkMode, setDarkMode] = useState(false);
	const [device, setDevice] = useState<InstagramDevice>("mobile");
	const [shuffleKey, setShuffleKey] = useState(0);
	const [colorTheme, setColorTheme] = useState<ColorTheme>(COLOR_THEMES[0]);

	// Custom aesthetic
	const [showCustomEditor, setShowCustomEditor] = useState(false);
	const [customName, setCustomName] = useState("My Custom Theme");
	const [customColors, setCustomColors] = useState<string[]>([
		...DEFAULT_CUSTOM_COLORS,
	]);

	const fileInputRef = useRef<HTMLInputElement>(null);

	const post: InstagramPostData = {
		username,
		avatarUrl,
		imageUrl,
		caption,
		reelThumbnailUrl,
		reelDuration,
	};

	const profile: InstagramProfileData = {
		displayName,
		bio,
		website,
		postsCount,
		followersCount,
		followingCount,
		isVerified,
		storyHighlights: highlights
			.split(",")
			.map((s) => s.trim())
			.filter(Boolean),
	};

	const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file) setImageUrl(URL.createObjectURL(file));
	};

	const handleApplyCustomTheme = useCallback(() => {
		setColorTheme({
			name: customName || "Custom",
			colors: [...customColors],
		});
	}, [customName, customColors]);

	const handleCustomColorChange = useCallback(
		(index: number, value: string) => {
			setCustomColors((prev) => {
				const next = [...prev];
				next[index] = value;
				return next;
			});
		},
		[],
	);

	const handleAddColor = useCallback(() => {
		setCustomColors((prev) => [...prev, "#888888"]);
	}, []);

	const handleRemoveColor = useCallback(
		(index: number) => {
			if (customColors.length <= 3) return;
			setCustomColors((prev) => prev.filter((_, i) => i !== index));
		},
		[customColors.length],
	);

	const previewWidth = DEVICE_WIDTHS[device];

	return (
		<div
			className="min-h-screen bg-gray-50"
			style={{ fontFamily: "'Inter', sans-serif" }}
		>
			{/* Header */}
			<header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
				<div className="flex items-center gap-3">
					<div className="bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 text-white rounded-lg p-1.5">
						<svg
							className="w-5 h-5"
							viewBox="0 0 24 24"
							fill="currentColor"
						>
							<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
						</svg>
					</div>
					<h1 className="text-lg font-semibold text-gray-900">
						Instagram Profile Preview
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
				{/* Sidebar */}
				<aside className="w-full lg:w-80 xl:w-96 bg-white border-b lg:border-b-0 lg:border-r border-gray-200 p-5 shrink-0 overflow-y-auto max-h-[calc(100vh-57px)]">
					<h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
						Profile Details
					</h2>

					<div className="space-y-4">
						{/* Username */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Username
							</label>
							<input
								type="text"
								value={username}
								onChange={(e) => setUsername(e.target.value)}
								placeholder="your.username"
								className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
							/>
						</div>

						{/* Display Name */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Display Name
							</label>
							<input
								type="text"
								value={displayName}
								onChange={(e) => setDisplayName(e.target.value)}
								placeholder="Your Name"
								className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
							/>
						</div>

						{/* Avatar URL */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Avatar URL
							</label>
							<input
								type="url"
								value={avatarUrl}
								onChange={(e) => setAvatarUrl(e.target.value)}
								placeholder="Profile photo URL (optional)"
								className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
							/>
						</div>

						{/* Bio */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Bio
							</label>
							<textarea
								value={bio}
								onChange={(e) => setBio(e.target.value)}
								placeholder="Write your bio..."
								rows={3}
								className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
							/>
							<p
								className={`text-xs mt-1 ${bio.length > 150 ? "text-amber-600 font-medium" : "text-gray-400"}`}
							>
								{bio.length}/150
							</p>
						</div>

						{/* Website */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Website
							</label>
							<input
								type="text"
								value={website}
								onChange={(e) => setWebsite(e.target.value)}
								placeholder="yoursite.com"
								className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
							/>
						</div>

						{/* Verified toggle */}
						<div className="flex items-center justify-between">
							<label className="text-sm font-medium text-gray-700">
								Verified badge
							</label>
							<button
								onClick={() => setIsVerified(!isVerified)}
								className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
									isVerified ? "bg-blue-500" : "bg-gray-300"
								}`}
								role="switch"
								aria-checked={isVerified}
							>
								<span
									className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
										isVerified
											? "translate-x-4.5"
											: "translate-x-0.5"
									}`}
								/>
							</button>
						</div>

						{/* Stats */}
						<div className="grid grid-cols-3 gap-2">
							<div>
								<label className="block text-xs font-medium text-gray-500 mb-1">
									Posts
								</label>
								<input
									type="number"
									value={postsCount}
									onChange={(e) =>
										setPostsCount(
											Number(e.target.value) || 0,
										)
									}
									className="w-full rounded-lg border border-gray-300 px-2 py-1.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
								/>
							</div>
							<div>
								<label className="block text-xs font-medium text-gray-500 mb-1">
									Followers
								</label>
								<input
									type="number"
									value={followersCount}
									onChange={(e) =>
										setFollowersCount(
											Number(e.target.value) || 0,
										)
									}
									className="w-full rounded-lg border border-gray-300 px-2 py-1.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
								/>
							</div>
							<div>
								<label className="block text-xs font-medium text-gray-500 mb-1">
									Following
								</label>
								<input
									type="number"
									value={followingCount}
									onChange={(e) =>
										setFollowingCount(
											Number(e.target.value) || 0,
										)
									}
									className="w-full rounded-lg border border-gray-300 px-2 py-1.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
								/>
							</div>
						</div>

						{/* Story Highlights */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Story Highlights
							</label>
							<input
								type="text"
								value={highlights}
								onChange={(e) => setHighlights(e.target.value)}
								placeholder="Travel, Food, Fitness"
								className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
							/>
							<p className="text-xs text-gray-400 mt-1">
								Comma-separated names
							</p>
						</div>

						{/* Post Image */}
						<div className="border-t border-gray-200 pt-4">
							<h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
								Latest Post
							</h3>
							<div className="space-y-2">
								{imageUrl && (
									<div className="relative aspect-square rounded-lg overflow-hidden border border-gray-200">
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
									className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
								/>
							</div>
						</div>

						{/* Color Theme selector */}
						<div className="border-t border-gray-200 pt-4">
							<h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
								Grid Aesthetic
							</h3>
							<p className="text-xs text-gray-500 mb-3">
								Choose a color palette for surrounding posts to
								check if your content fits the page aesthetic.
							</p>
							<div className="grid grid-cols-2 gap-2">
								{COLOR_THEMES.map((theme) => (
									<button
										key={theme.name}
										onClick={() => {
											setColorTheme(theme);
											setShowCustomEditor(false);
										}}
										className={`flex flex-col items-start gap-1.5 p-2 rounded-lg border transition-all cursor-pointer ${
											colorTheme.name === theme.name &&
											!showCustomEditor
												? "border-pink-500 bg-pink-50 shadow-sm"
												: "border-gray-200 hover:border-gray-300"
										}`}
									>
										<div className="flex gap-0.5">
											{theme.colors
												.slice(0, 6)
												.map((c, i) => (
													<div
														key={i}
														className="w-4 h-4 rounded-sm"
														style={{
															backgroundColor: c,
														}}
													/>
												))}
										</div>
										<span className="text-[11px] font-medium text-gray-700 leading-tight">
											{theme.name}
										</span>
									</button>
								))}
							</div>

							{/* Custom aesthetic toggle */}
							<button
								onClick={() =>
									setShowCustomEditor(!showCustomEditor)
								}
								className={`mt-3 w-full flex items-center justify-center gap-2 p-2.5 rounded-lg border-2 border-dashed transition-all cursor-pointer ${
									showCustomEditor
										? "border-pink-500 bg-pink-50 text-pink-700"
										: "border-gray-300 text-gray-500 hover:border-gray-400 hover:text-gray-700"
								}`}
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
										d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42"
									/>
								</svg>
								<span className="text-sm font-medium">
									{showCustomEditor
										? "Custom Aesthetic"
										: "Create Custom Aesthetic"}
								</span>
							</button>

							{/* Custom color editor */}
							{showCustomEditor && (
								<div className="mt-3 p-3 rounded-lg border border-gray-200 bg-gray-50 space-y-3">
									{/* Theme name */}
									<div>
										<label className="block text-xs font-medium text-gray-600 mb-1">
											Theme Name
										</label>
										<input
											type="text"
											value={customName}
											onChange={(e) =>
												setCustomName(e.target.value)
											}
											placeholder="My Custom Theme"
											className="w-full rounded-md border border-gray-300 px-2.5 py-1.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
										/>
									</div>

									{/* Color swatches */}
									<div>
										<label className="block text-xs font-medium text-gray-600 mb-1.5">
											Colors ({customColors.length})
										</label>
										<div className="grid grid-cols-4 gap-2">
											{customColors.map((color, i) => (
												<div
													key={i}
													className="relative group"
												>
													<label className="block cursor-pointer">
														<div
															className="w-full aspect-square rounded-md border border-gray-300 shadow-sm"
															style={{
																backgroundColor:
																	color,
															}}
														/>
														<input
															type="color"
															value={color}
															onChange={(e) =>
																handleCustomColorChange(
																	i,
																	e.target
																		.value,
																)
															}
															className="sr-only"
														/>
													</label>
													{customColors.length >
														3 && (
														<button
															onClick={() =>
																handleRemoveColor(
																	i,
																)
															}
															className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-[10px] leading-none flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
														>
															&times;
														</button>
													)}
												</div>
											))}
											{/* Add color button */}
											<button
												onClick={handleAddColor}
												className="aspect-square rounded-md border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 hover:border-gray-400 hover:text-gray-500 transition-colors cursor-pointer"
											>
												<svg
													className="w-5 h-5"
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
									</div>

									{/* Apply button */}
									<button
										onClick={handleApplyCustomTheme}
										className="w-full py-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-semibold hover:from-pink-600 hover:to-purple-700 transition-colors cursor-pointer"
									>
										Apply Custom Theme
									</button>

									{/* Preview strip */}
									<div className="flex gap-0.5 justify-center">
										{customColors.map((c, i) => (
											<div
												key={i}
												className="w-5 h-5 rounded-sm"
												style={{
													backgroundColor: c,
												}}
											/>
										))}
									</div>
								</div>
							)}
						</div>
					</div>
				</aside>

				{/* Main Content */}
				<main className="flex-1 min-w-0 p-5">
					{/* Controls Bar */}
					<div className="flex flex-wrap items-center justify-between gap-4 mb-5">
						{/* Link to post preview */}
						<a
							href="/instagram-preview"
							className="text-sm text-pink-600 hover:text-pink-800 font-medium transition-colors"
						>
							Switch to Post Preview &rarr;
						</a>

						<div className="flex items-center gap-4">
							{/* Shuffle */}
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
										InstagramDevice,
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
							<ProfilePreview
								post={post}
								profile={profile}
								darkMode={darkMode}
								device={device}
								shuffleKey={shuffleKey}
								colorTheme={colorTheme}
							/>
						</div>
					</div>

					{/* Width indicator */}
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
