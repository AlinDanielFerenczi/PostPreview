import type { ColorTheme } from "./types";

/* ------------------------------------------------------------------ */
/*  Color themes for surrounding grid posts                            */
/* ------------------------------------------------------------------ */
export const COLOR_THEMES: ColorTheme[] = [
	{
		name: "Warm Sunset",
		colors: [
			"#e8956a",
			"#d4785c",
			"#f2b38a",
			"#c4614a",
			"#f0c9a0",
			"#b85940",
			"#e6a070",
			"#d99060",
			"#c87850",
			"#f5d4b0",
			"#e08858",
			"#cf6848",
		],
	},
	{
		name: "Ocean Breeze",
		colors: [
			"#5b9bd5",
			"#3a7cb8",
			"#88c4e8",
			"#2d6a9f",
			"#a8d8f0",
			"#4a8cc8",
			"#6baad8",
			"#78b8e0",
			"#3580b0",
			"#b0dff5",
			"#5090c0",
			"#2870a8",
		],
	},
	{
		name: "Forest Green",
		colors: [
			"#6b9b6a",
			"#4a7a4a",
			"#8fbc8b",
			"#3d6b3d",
			"#a8d4a0",
			"#5a8a58",
			"#78a878",
			"#88b888",
			"#4e7e4e",
			"#b8e0b0",
			"#6a9668",
			"#3e7040",
		],
	},
	{
		name: "Lavender Dream",
		colors: [
			"#9b8ec4",
			"#7b6ba8",
			"#baa8d8",
			"#6a58a0",
			"#d0c0e8",
			"#8878b8",
			"#a898c8",
			"#b0a0d0",
			"#7868b0",
			"#ddd0f0",
			"#9080c0",
			"#6858a8",
		],
	},
	{
		name: "Monochrome",
		colors: [
			"#888888",
			"#666666",
			"#aaaaaa",
			"#555555",
			"#bbbbbb",
			"#777777",
			"#999999",
			"#a0a0a0",
			"#606060",
			"#cccccc",
			"#808080",
			"#505050",
		],
	},
	{
		name: "Pastel",
		colors: [
			"#f4b8c1",
			"#a8d8ea",
			"#f9e4b7",
			"#b5e8c3",
			"#d4b8e0",
			"#f9d4b8",
			"#b8d4f0",
			"#e8c8d8",
			"#c8e8d0",
			"#f0d0c8",
			"#c0d8e8",
			"#e0d0e8",
		],
	},
	{
		name: "Earthy Tones",
		colors: [
			"#a08060",
			"#806040",
			"#c0a080",
			"#705030",
			"#d0b898",
			"#907050",
			"#b09070",
			"#b8a078",
			"#785838",
			"#d8c8a8",
			"#988060",
			"#685030",
		],
	},
	{
		name: "Neon Pop",
		colors: [
			"#ff6b9d",
			"#c44dff",
			"#00d4ff",
			"#ff9a3c",
			"#39ff14",
			"#ff3860",
			"#7b61ff",
			"#00e5ff",
			"#ffdd00",
			"#ff4081",
			"#536dfe",
			"#00e676",
		],
	},
	{
		name: "Minimalist White",
		colors: [
			"#f5f5f5",
			"#ebebeb",
			"#fafafa",
			"#e0e0e0",
			"#f0f0f0",
			"#e8e8e8",
			"#f2f2f2",
			"#ededed",
			"#e5e5e5",
			"#f8f8f8",
			"#eeeeee",
			"#e2e2e2",
		],
	},
	{
		name: "Dark Moody",
		colors: [
			"#2a2a2a",
			"#1a1a2e",
			"#3a2a2a",
			"#1e2a3a",
			"#2e1a2e",
			"#2a3a2a",
			"#3a3a2a",
			"#2a2a3a",
			"#1a2a2a",
			"#3a2a3a",
			"#2a1a3a",
			"#2e2e1a",
		],
	},
];

/* ------------------------------------------------------------------ */
/*  Sample IG accounts for feed                                        */
/* ------------------------------------------------------------------ */
function avatarUri(letter: string, hue: number): string {
	return `data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88">` +
			`<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
			`<stop offset="0%" stop-color="hsl(${hue},70%,55%)"/>` +
			`<stop offset="100%" stop-color="hsl(${(hue + 40) % 360},70%,45%)"/>` +
			`</linearGradient></defs>` +
			`<circle cx="44" cy="44" r="44" fill="url(#g)"/>` +
			`<text x="44" y="44" dy=".35em" text-anchor="middle" fill="#fff" font-size="38" font-family="sans-serif">${letter}</text>` +
			`</svg>`,
	)}`;
}

export interface SampleIGPost {
	username: string;
	avatarUrl: string;
	caption: string;
	likes: number;
	timeAgo: string;
	isVerified: boolean;
}

export const SAMPLE_IG_POSTS: SampleIGPost[] = [
	{
		username: "wanderlust.travels",
		avatarUrl: avatarUri("W", 200),
		caption: "Lost in the misty mountains 🏔️ #travel #adventure #explore",
		likes: 4823,
		timeAgo: "2h",
		isVerified: false,
	},
	{
		username: "chef.marco",
		avatarUrl: avatarUri("M", 30),
		caption:
			"Today's special: hand-pulled noodles with a 12-hour pork broth 🍜 Recipe coming soon!",
		likes: 12480,
		timeAgo: "5h",
		isVerified: true,
	},
	{
		username: "daily.minimalism",
		avatarUrl: avatarUri("D", 0),
		caption: "Less is more. ✨",
		likes: 8920,
		timeAgo: "8h",
		isVerified: false,
	},
	{
		username: "fitlife.emma",
		avatarUrl: avatarUri("E", 320),
		caption:
			"Morning run done ✅ 10K in 48 minutes — new personal best! Remember: you don't have to be perfect, just consistent. #running #fitness",
		likes: 3241,
		timeAgo: "1h",
		isVerified: false,
	},
	{
		username: "coffeecultureco",
		avatarUrl: avatarUri("C", 25),
		caption:
			"The perfect pour-over is all about patience ☕ 92°C water, 30s bloom, 3:30 total. What's your method?",
		likes: 6758,
		timeAgo: "3h",
		isVerified: true,
	},
	{
		username: "urban.lens",
		avatarUrl: avatarUri("U", 180),
		caption:
			"City lights after rain hit different 🌃 Shot on iPhone, edited in Lightroom. #streetphotography #urban",
		likes: 15620,
		timeAgo: "12h",
		isVerified: false,
	},
	{
		username: "botanica.studio",
		avatarUrl: avatarUri("B", 120),
		caption:
			"New monstera leaf unfurling 🌿 Three months of patience for this beauty. Worth every day.",
		likes: 9340,
		timeAgo: "6h",
		isVerified: false,
	},
	{
		username: "dev.stories",
		avatarUrl: avatarUri("D", 260),
		caption:
			"Shipped v2.0 at 3am. Is it perfect? No. Is it out there? Yes. That's what matters. 🚀 #buildinpublic",
		likes: 2180,
		timeAgo: "4h",
		isVerified: false,
	},
];

/* ------------------------------------------------------------------ */
/*  Reels sample data                                                  */
/* ------------------------------------------------------------------ */
export interface SampleReel {
	username: string;
	avatarUrl: string;
	caption: string;
	likes: number;
	comments: number;
	audioName: string;
	/** Gradient background for reel thumbnails */
	gradientFrom: string;
	gradientTo: string;
	views: string;
}

export const SAMPLE_REELS: SampleReel[] = [
	{
		username: "dance.moves",
		avatarUrl: avatarUri("D", 340),
		caption: "New choreo 🔥 #dance #viral",
		likes: 45200,
		comments: 823,
		audioName: "Original Audio - dance.moves",
		gradientFrom: "#ff6b6b",
		gradientTo: "#ee5a24",
		views: "1.2M",
	},
	{
		username: "cooking.quick",
		avatarUrl: avatarUri("C", 40),
		caption: "60 second pasta recipe 🍝",
		likes: 28900,
		comments: 412,
		audioName: "Cooking Beats - @musiclib",
		gradientFrom: "#f9ca24",
		gradientTo: "#f0932b",
		views: "890K",
	},
	{
		username: "nature.wow",
		avatarUrl: avatarUri("N", 130),
		caption: "Nature is healing 🌊",
		likes: 67300,
		comments: 1204,
		audioName: "Ocean Sounds - nature.wow",
		gradientFrom: "#6ab04c",
		gradientTo: "#2d98da",
		views: "3.4M",
	},
	{
		username: "comedy.central",
		avatarUrl: avatarUri("C", 280),
		caption: "POV: your code works first try 😂",
		likes: 124000,
		comments: 3420,
		audioName: "Funny Sound #23",
		gradientFrom: "#8854d0",
		gradientTo: "#a55eea",
		views: "5.8M",
	},
	{
		username: "diy.crafts",
		avatarUrl: avatarUri("D", 60),
		caption: "Turn old jeans into a bag 👜 #DIY #upcycle",
		likes: 18700,
		comments: 289,
		audioName: "Chill Lo-fi - @beats",
		gradientFrom: "#eb4d4b",
		gradientTo: "#6c5ce7",
		views: "456K",
	},
	{
		username: "pet.moments",
		avatarUrl: avatarUri("P", 20),
		caption: "When the cat discovers the mirror 🐱",
		likes: 89400,
		comments: 2100,
		audioName: "Original Audio - pet.moments",
		gradientFrom: "#fd79a8",
		gradientTo: "#e17055",
		views: "4.1M",
	},
	{
		username: "art.timelapse",
		avatarUrl: avatarUri("A", 300),
		caption: "24 hours of painting in 30 seconds 🎨",
		likes: 52100,
		comments: 876,
		audioName: "Aesthetic Vibes - @soundlib",
		gradientFrom: "#0984e3",
		gradientTo: "#00cec9",
		views: "2.7M",
	},
	{
		username: "travel.shorts",
		avatarUrl: avatarUri("T", 190),
		caption: "Santorini sunsets > everything 🌅",
		likes: 71800,
		comments: 1560,
		audioName: "Summer Vibes - @tropicbeats",
		gradientFrom: "#e17055",
		gradientTo: "#fdcb6e",
		views: "3.9M",
	},
];

/* ------------------------------------------------------------------ */
/*  Shuffle utility                                                    */
/* ------------------------------------------------------------------ */
export function shuffleArray<T>(arr: T[], key: number): T[] {
	const copy = [...arr];
	let seed = key;
	for (let i = copy.length - 1; i > 0; i--) {
		seed = (seed * 16807 + 11) % 2147483647;
		const j = seed % (i + 1);
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}

export function formatCount(n: number): string {
	if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
	if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1)}K`;
	return n.toString();
}
