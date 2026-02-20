import type { PostData } from "./types";

function avatarUri(letter: string, hue: number): string {
	return `data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88">` +
			`<circle cx="44" cy="44" r="44" fill="hsl(${hue},50%,45%)"/>` +
			`<text x="44" y="44" dy=".35em" text-anchor="middle" fill="#fff" font-size="40" font-family="sans-serif">${letter}</text>` +
			`</svg>`,
	)}`;
}

export interface SampleVideo extends PostData {
	views: string;
	age: string;
}

/**
 * Deterministic shuffle based on a numeric key.
 * Returns a new array with items in a shuffled order.
 */
export function shuffleVideos(
	videos: SampleVideo[],
	key: number,
): SampleVideo[] {
	const arr = [...videos];
	let seed = key;
	for (let i = arr.length - 1; i > 0; i--) {
		seed = (seed * 16807 + 11) % 2147483647;
		const j = seed % (i + 1);
		[arr[i], arr[j]] = [arr[j], arr[i]];
	}
	return arr;
}

export const SAMPLE_VIDEOS: SampleVideo[] = [
	{
		title: "I Built a Mass Driver in My Garage — Here's What Happened",
		description:
			"After 6 months of engineering and testing, I finally completed the electromagnetic mass driver. In this video I walk through the full build process.",
		thumbnailUrl:
			"https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=640&h=360&fit=crop",
		channelName: "Backyard Engineering",
		channelAvatarUrl: avatarUri("B", 200),
		duration: "24:17",
		views: "2.1M views",
		age: "3 weeks ago",
	},
	{
		title: "Why Nobody Talks About This CSS Feature",
		description:
			"Container queries changed everything about responsive design, yet most developers still don't use them. Let me show you what you're missing.",
		thumbnailUrl:
			"https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=640&h=360&fit=crop",
		channelName: "Frontend Mastery",
		channelAvatarUrl: avatarUri("F", 280),
		duration: "12:05",
		views: "845K views",
		age: "5 days ago",
	},
	{
		title: "I Tried Living on $1/Day in Tokyo for a Week",
		description:
			"Japan is known for being expensive, but can you survive on almost nothing? I spent 7 days finding out and the results were surprising.",
		thumbnailUrl:
			"https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=640&h=360&fit=crop",
		channelName: "Budget Explorer",
		channelAvatarUrl: avatarUri("B", 20),
		duration: "31:42",
		views: "5.4M views",
		age: "2 months ago",
	},
	{
		title: "The Most Underrated Albums of 2025 — A Deep Dive",
		description:
			"From obscure indie releases to overlooked gems in hip-hop and electronic music, these are the albums that deserved way more attention.",
		thumbnailUrl:
			"https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=640&h=360&fit=crop",
		channelName: "Sound Theory",
		channelAvatarUrl: avatarUri("S", 320),
		duration: "18:33",
		views: "312K views",
		age: "1 week ago",
	},
	{
		title: "Mechanical Keyboard Tier List — 40 Boards Ranked",
		description:
			"I've tested over 40 mechanical keyboards this year. Here's my definitive ranking from budget to endgame.",
		thumbnailUrl:
			"https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=640&h=360&fit=crop",
		channelName: "Type Central",
		channelAvatarUrl: avatarUri("T", 160),
		duration: "27:09",
		views: "1.8M views",
		age: "10 days ago",
	},
	{
		title: "How I 3x'd My Productivity with One Simple Change",
		description:
			"It sounds clickbaity but hear me out. After burning out twice, I restructured my entire day around a single principle.",
		thumbnailUrl:
			"https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=640&h=360&fit=crop",
		channelName: "Optimal Living",
		channelAvatarUrl: avatarUri("O", 45),
		duration: "15:21",
		views: "4.2M views",
		age: "6 days ago",
	},
	{
		title: "Making a Game in 48 Hours — Ludum Dare 57",
		description:
			"Game jam devlog: from concept art to a playable build in just two days. Made with Godot 4 and a lot of coffee.",
		thumbnailUrl:
			"https://images.unsplash.com/photo-1556438064-2d7646166914?w=640&h=360&fit=crop",
		channelName: "DevLog Daily",
		channelAvatarUrl: avatarUri("D", 120),
		duration: "22:14",
		views: "674K views",
		age: "3 days ago",
	},
	{
		title: "Everything Wrong with Modern Architecture",
		description:
			"Why do all new buildings look the same? An exploration of how economics, regulation, and taste converged into glass boxes.",
		thumbnailUrl:
			"https://images.unsplash.com/photo-1486325212027-8081e485255e?w=640&h=360&fit=crop",
		channelName: "Built Different",
		channelAvatarUrl: avatarUri("B", 0),
		duration: "34:50",
		views: "7.3M views",
		age: "1 month ago",
	},
	{
		title: "The Science Behind Why You Can't Sleep",
		description:
			"A neuroscientist explains the real reasons your brain refuses to shut off at night and what actually works to fix it.",
		thumbnailUrl:
			"https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=640&h=360&fit=crop",
		channelName: "Brain Explained",
		channelAvatarUrl: avatarUri("B", 250),
		duration: "19:47",
		views: "3.6M views",
		age: "2 weeks ago",
	},
	{
		title: "Cooking a Full Italian Dinner with Only $20",
		description:
			"Antipasto, fresh pasta, and tiramisu — all from scratch, all on a tight budget. Full recipes in the description.",
		thumbnailUrl:
			"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=640&h=360&fit=crop",
		channelName: "Kitchen on a Dime",
		channelAvatarUrl: avatarUri("K", 80),
		duration: "28:36",
		views: "1.1M views",
		age: "4 days ago",
	},
	{
		title: "Hiking the Most Dangerous Trail in Europe Alone",
		description:
			"The Caminito del Rey was once called the world's most dangerous walkway. I hiked the original, unrestored path solo.",
		thumbnailUrl:
			"https://images.unsplash.com/photo-1551632811-561732d1e306?w=640&h=360&fit=crop",
		channelName: "Trails & Tales",
		channelAvatarUrl: avatarUri("T", 140),
		duration: "41:03",
		views: "9.1M views",
		age: "3 months ago",
	},
	{
		title: "Why Electric Cars Are Failing in Cold Climates",
		description:
			"Battery degradation, charging infrastructure gaps, and range anxiety — is the EV revolution stalling in Scandinavia?",
		thumbnailUrl:
			"https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=640&h=360&fit=crop",
		channelName: "Tech Realist",
		channelAvatarUrl: avatarUri("T", 190),
		duration: "16:28",
		views: "2.8M views",
		age: "8 days ago",
	},
];
